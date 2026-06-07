const CONFIG = {
  // TODO: Replace with your actual Google Spreadsheet ID
  SPREADSHEET_ID: "18iJlOwCQ7Uk3-JrsOoN3mFL4Bq_hS390mAIUDVKJ0lc",
  ROOM_SHEET_NAME: "RoomBookings",
  STARLINK_SHEET_NAME: "StarlinkBookings",
  FEATURED_ROOMS_SHEET_NAME: "FeaturedRooms",
  ADMIN_CREDENTIALS_SHEET_NAME: "AdminCredentials",
  
  // Drive Folder IDs for uploads (Get this from the folder's URL: drive.google.com/drive/folders/YOUR_FOLDER_ID)
  REQUEST_LETTERS_FOLDER_ID: "1yF30uMqsxNpWCqgP0bFTwUvawj9CoZXY",
  FEATURED_ROOMS_FOLDER_ID: "1xDMX6ag6yklgymSCHxTGf1kN-XPCLUZ7",

  ATTENDANCE_SHEET_NAME: "EventAttendance"
};

/**
 * Main entry point for the Web App.
 * Handles serving the main page or the admin page based on query parameters.
 * e.g., ?page=admin
 */
function doGet(e) {
  let templateName = 'Index';
  if (e.parameter.page === 'admin') {
    templateName = 'Admin';
  } else if (e.parameter.page === 'attendance') {
    templateName = 'Attendance';
  }
  
  const template = HtmlService.createTemplateFromFile(templateName);
  return template.evaluate()
      .setTitle('DTC Reservation System')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Run this function once from the Apps Script editor to trigger the required Google Drive authorization.
 */
function authorizeDrive() {
  DriveApp.getFoldersByName('DTC Bookings Letters');
  Logger.log("Authorization successful!");
}

/**
 * Utility function to include other HTML files (CSS, JS, Partials)
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Generate a unique booking ID
 * Format: PREFIX-YYYYMMDD-XXXX (XXXX is random 4 digits)
 */
function generateBookingId(prefix) {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const randomNum = Math.floor(1000 + Math.random() * 9000); // 1000 to 9999
  
  return `${prefix}-${year}${month}${day}-${randomNum}`;
}

/**
 * Submits a Room Booking.
 * @param {Object} data - Form data from client
 */
function submitRoomBooking(data) {
  try {
    const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID).getSheetByName(CONFIG.ROOM_SHEET_NAME);
    if (!sheet) throw new Error("RoomBookings sheet not found. Please create it.");
    
    const isEdit = !!data.rowNumber;
    const bookingId = isEdit ? data.bookingId : generateBookingId('RB');
    const timestamp = isEdit && data.timestamp ? data.timestamp : new Date();
    const status = data.status || 'Pending'; // Admin edit passes Confirmed or keeps it

    // Handle File Upload to Drive if provided
    let fileUrl = isEdit && data.existingFileUrl ? data.existingFileUrl : 'No File Attached';
    if (data.requestLetterData) {
      try {
        const decoded = Utilities.base64Decode(data.requestLetterData);
        const blob = Utilities.newBlob(decoded, data.requestLetterMime, bookingId + '_' + data.requestLetterName);
        
        // Get folder by ID directly
        const folder = DriveApp.getFolderById(CONFIG.REQUEST_LETTERS_FOLDER_ID);
        
        const file = folder.createFile(blob);
        fileUrl = file.getUrl();
      } catch (e) {
        fileUrl = 'Upload Failed: ' + e.message;
      }
    }

    // Columns: Booking ID | Timestamp | DTC Location | Event Name | Full Name | Email | Phone | Room Type | Start | End | Participants | Notes | Request Letter | Status
    const row = [
      bookingId,
      timestamp,
      data.dtcOffice,
      data.eventName,
      data.fullName,
      data.email,
      data.phone,
      data.roomType,
      data.checkIn,
      data.checkOut,
      data.participants,
      data.notes || '',
      fileUrl,
      status
    ];
    
    if (isEdit) {
      sheet.getRange(data.rowNumber, 1, 1, 14).setValues([row]);
    } else {
      sheet.appendRow(row);
      // Send confirmation email only for new bookings
      sendConfirmationEmail(data.email, data.fullName, bookingId, 'Room Booking', `
        <strong>Event Name:</strong> ${data.eventName}<br>
        <strong>Room Type:</strong> ${data.roomType}<br>
        <strong>Start:</strong> ${data.checkIn}<br>
        <strong>End:</strong> ${data.checkOut}
      `);
    }
    
    return { success: true, bookingId: bookingId };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Submits a Starlink Booking.
 * @param {Object} data - Form data from client
 */
function submitStarlinkBooking(data) {
  try {
    const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID).getSheetByName(CONFIG.STARLINK_SHEET_NAME);
    if (!sheet) throw new Error("StarlinkBookings sheet not found. Please create it.");

    const isEdit = !!data.rowNumber;
    const bookingId = isEdit ? data.bookingId : generateBookingId('SB');
    const timestamp = isEdit && data.timestamp ? data.timestamp : new Date();
    const status = data.status || 'Pending';
    
    // Handle File Upload to Drive if provided
    let fileUrl = isEdit && data.existingFileUrl ? data.existingFileUrl : 'No File Attached';
    if (data.requestLetterData) {
      try {
        const decoded = Utilities.base64Decode(data.requestLetterData);
        const blob = Utilities.newBlob(decoded, data.requestLetterMime, bookingId + '_' + data.requestLetterName);
        
        // Get folder by ID directly
        const folder = DriveApp.getFolderById(CONFIG.REQUEST_LETTERS_FOLDER_ID);
        
        const file = folder.createFile(blob);
        fileUrl = file.getUrl();
      } catch (e) {
        fileUrl = 'Upload Failed: ' + e.message;
      }
    }

    // Columns: Booking ID | Timestamp | DTC Location | Event Name | Full Name | Email | Phone | Start | End | Notes | Request Letter | Status
    const row = [
      bookingId,
      timestamp,
      data.dtcOffice,
      data.eventName,
      data.fullName,
      data.email,
      data.phone,
      data.checkIn,
      data.checkOut,
      data.notes || '',
      fileUrl,
      status
    ];
    
    if (isEdit) {
      sheet.getRange(data.rowNumber, 1, 1, 12).setValues([row]);
    } else {
      sheet.appendRow(row);
      // Send confirmation email only for new bookings
      sendConfirmationEmail(data.email, data.fullName, bookingId, 'Starlink Internet', `
        <strong>Event Name:</strong> ${data.eventName}<br>
        <strong>Start:</strong> ${data.checkIn}<br>
        <strong>End:</strong> ${data.checkOut}
      `);
    }
    
    return { success: true, bookingId: bookingId };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Returns available room types from Sheet or mocked for now.
 */
function getRoomAvailability() {
  // In a real scenario, this would query the sheet for overlapping dates.
  // We'll return mock availability for the UI demonstration.
  return {
    'Standard': 'Available',
    'Deluxe': 'Limited',
    'Suite': 'Full',
    'Family Room': 'Available'
  };
}

/**
 * Returns hardcoded Starlink plans data
 */
function getStarlinkPlans() {
  return [
    { name: 'Residential', price: 2999, speed: 'Up to 200 Mbps', popular: true, icon: '🏠' },
    { name: 'Roam', price: 4499, speed: 'Up to 150 Mbps', popular: false, icon: '🚐' },
    { name: 'Business', price: 8999, speed: 'Up to 500 Mbps', popular: false, icon: '🏢' },
    { name: 'Maritime', price: 14999, speed: 'Up to 220 Mbps', popular: false, icon: '⛴️' }
  ];
}

/**
 * Sends a stylized HTML confirmation email
 */
function sendConfirmationEmail(toEmail, name, bookingId, serviceName, detailsHtml) {
  const subject = `Your ${serviceName} Booking is Confirmed! [${bookingId}]`;
  const body = `
    <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #FFC200; color: #1B2A4A; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-family: 'Poppins', sans-serif;">Booking Confirmed</h1>
      </div>
      <div style="padding: 20px; color: #333;">
        <p>Hi ${name},</p>
        <p>Thank you for booking with us! Your <strong>${serviceName}</strong> request has been received.</p>
        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0 0 10px 0;"><strong>Booking ID:</strong> ${bookingId}</p>
          ${detailsHtml}
        </div>
        <p>If you have any questions, please contact our support line at support@example.com.</p>
      </div>
      <div style="background-color: #1B2A4A; color: #fff; text-align: center; padding: 15px; font-size: 12px;">
        &copy; ${new Date().getFullYear()} DTC Reservation System. All rights reserved.
      </div>
    </div>
  `;
  
  GmailApp.sendEmail(toEmail, subject, "", {
    htmlBody: body,
    name: "Booking System"
  });
}

/**
 * ADMIN FUNCTIONS
 */

function verifyAdminLogin(username, password) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    let sheet = ss.getSheetByName(CONFIG.ADMIN_CREDENTIALS_SHEET_NAME);
    
    // If sheet doesn't exist, create it and populate with default admin data
    if (!sheet) {
      sheet = ss.insertSheet(CONFIG.ADMIN_CREDENTIALS_SHEET_NAME);
      const headers = ['Username', 'Password', 'Location'];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
      
      const defaultAdmins = [
        ['admin_iligan', 'password123', 'Iligan City'],
        ['admin_maramag', 'password123', 'Maramag'],
        ['admin_tubod', 'password123', 'Tubod'],
        ['super_admin', 'password123', 'ALL']
      ];
      
      // Append default admins
      sheet.getRange(2, 1, defaultAdmins.length, 3).setValues(defaultAdmins);
    }
    
    // Fetch data and verify
    const data = sheet.getDataRange().getValues();
    if (data.length > 1) {
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const sheetUser = String(row[0]).trim();
        const sheetPass = String(row[1]);
        const sheetLoc = String(row[2]).trim();
        
        if (sheetUser === username && sheetPass === password) {
          return { success: true, username: sheetUser, location: sheetLoc };
        }
      }
    }
    
    return { success: false, error: 'Invalid username or password' };
  } catch (error) {
    return { success: false, error: 'Database error: ' + error.message };
  }
}

function getAllBookings(adminLocation) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const allBookings = { rooms: [], starlink: [] };
    
    // Fetch Room Bookings
    const roomSheet = ss.getSheetByName(CONFIG.ROOM_SHEET_NAME);
    if (roomSheet) {
      const rData = roomSheet.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        const row = rData[i];
        const rowLocation = String(row[2]).trim();
        if (adminLocation !== 'ALL' && !rowLocation.includes(adminLocation)) continue;
        
        allBookings.rooms.push({
          rowNumber: i + 1,
          bookingId: String(row[0] || ''),
          timestamp: row[1] instanceof Date ? row[1].toISOString() : String(row[1] || ''),
          dtcLocation: rowLocation,
          eventName: String(row[3] || ''),
          name: String(row[4] || ''),
          email: String(row[5] || ''),
          phone: String(row[6] || ''),
          type: String(row[7] || ''),
          start: row[8] instanceof Date ? row[8].toISOString() : String(row[8] || ''),
          end: row[9] instanceof Date ? row[9].toISOString() : String(row[9] || ''),
          participants: String(row[10] || ''),
          notes: String(row[11] || ''),
          requestLetterUrl: String(row[12] || ''),
          status: String(row[13] || '')
        });
      }
    }
    
    // Fetch Starlink Bookings
    const starlinkSheet = ss.getSheetByName(CONFIG.STARLINK_SHEET_NAME);
    if (starlinkSheet) {
      const starlinkData = starlinkSheet.getDataRange().getValues();
      for (let i = 1; i < starlinkData.length; i++) {
        const row = starlinkData[i];
        
        // Apply location filtering (Index 2 is DTC Location)
        const rowLocation = String(row[2]).trim();
        if (adminLocation !== 'ALL' && !rowLocation.includes(adminLocation)) continue;

        allBookings.starlink.push({
          rowNumber: i + 1,
          bookingId: String(row[0] || ''),
          timestamp: row[1] instanceof Date ? row[1].toISOString() : String(row[1] || ''),
          location: rowLocation,
          eventName: String(row[3] || ''),
          name: String(row[4] || ''),
          email: String(row[5] || ''),
          phone: String(row[6] || ''),
          start: row[7] instanceof Date ? row[7].toISOString() : String(row[7] || ''),
          end: row[8] instanceof Date ? row[8].toISOString() : String(row[8] || ''),
          notes: String(row[9] || ''),
          requestLetterUrl: String(row[10] || ''),
          status: String(row[11] || '')
        });
      }
    }
    
    return { success: true, rooms: allBookings.rooms, starlink: allBookings.starlink };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function updateBookingStatus(serviceType, rowNumber, newStatus) {
  try {
    const sheetName = serviceType === 'room' ? CONFIG.ROOM_SHEET_NAME : CONFIG.STARLINK_SHEET_NAME;
    const statusColumnIndex = serviceType === 'room' ? 14 : 12; // 1-indexed (Column N for Room, Column L for Starlink)
    
    const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID).getSheetByName(sheetName);
    if (!sheet) throw new Error("Sheet not found");
    
    sheet.getRange(rowNumber, statusColumnIndex).setValue(newStatus);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * FEATURED ROOMS CRUD
 */

function getFeaturedRooms() {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    let sheet = ss.getSheetByName(CONFIG.FEATURED_ROOMS_SHEET_NAME);
    
    // If sheet doesn't exist, create it and add headers
    if (!sheet) {
      sheet = ss.insertSheet(CONFIG.FEATURED_ROOMS_SHEET_NAME);
      const headers = ['Location', 'Title', 'ImageURL', 'BadgeText', 'BadgeStyle', 'Pax', 'Chairs', 'Tables', 'PCs'];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
    }
    
    // If the sheet has no data (only headers or completely empty), populate it with defaults
    if (sheet.getLastRow() <= 1) {
      const defaultRooms = [
        ['Iligan City', 'Conference Room', 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=600&q=80', 'Available', '', 20, 20, 5, 1],
        ['Iligan City', 'Collaboration Room I', 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=600&q=80', 'Limited', 'background:#e74c3c; color:#fff;', 10, 10, 3, 2],
        ['Iligan City', 'Collaboration Room II', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80', 'Available', '', 10, 10, 3, 2],
        ['Iligan City', 'Training Center', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80', 'Available', '', 50, 50, 10, 1],
        
        ['Maramag', 'Conference Room', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80', 'Available', '', 25, 25, 6, 2],
        ['Maramag', 'Collaboration Room I', 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=600&q=80', 'Available', '', 12, 12, 4, 1],
        ['Maramag', 'Collaboration Room II', 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80', 'Maintenance', 'background:#f39c12; color:#fff;', 12, 12, 4, 1],
        ['Maramag', 'Training Center', 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=600&q=80', 'Available', '', 40, 40, 8, 2],
        
        ['Tubod', 'Conference Room', 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=600&q=80', 'Limited', 'background:#e74c3c; color:#fff;', 15, 15, 4, 1],
        ['Tubod', 'Collaboration Room I', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80', 'Available', '', 8, 8, 2, 1],
        ['Tubod', 'Collaboration Room II', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80', 'Available', '', 8, 8, 2, 1],
        ['Tubod', 'Training Center', 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=600&q=80', 'Available', '', 30, 30, 6, 1]
      ];
      // If empty, set headers first
      if (sheet.getLastRow() === 0) {
        const headers = ['Location', 'Title', 'ImageURL', 'BadgeText', 'BadgeStyle', 'Pax', 'Chairs', 'Tables', 'PCs'];
        sheet.appendRow(headers);
        sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
      }
      sheet.getRange(2, 1, defaultRooms.length, 9).setValues(defaultRooms);
    }

    const data = sheet.getDataRange().getValues();
    const rooms = {};
    
    if (data.length > 1) {
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const location = row[0];
        
        if (!rooms[location]) rooms[location] = [];
        
        rooms[location].push({
          rowNumber: i + 1,
          location: location,
          title: row[1],
          img: row[2],
          badge: row[3],
          badgeStyle: row[4],
          pax: row[5],
          chairs: row[6],
          tables: row[7],
          pcs: row[8]
        });
      }
    }
    
    return { success: true, data: rooms };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function saveFeaturedRoom(roomData) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const sheet = ss.getSheetByName(CONFIG.FEATURED_ROOMS_SHEET_NAME);
    if (!sheet) throw new Error("FeaturedRooms sheet not found.");
    
    let imgUrl = roomData.imgOld || '';
    
    // Process new image upload if provided
    if (roomData.imgData) {
      try {
        const decoded = Utilities.base64Decode(roomData.imgData);
        const blob = Utilities.newBlob(decoded, roomData.imgMime, new Date().getTime() + '_' + roomData.imgName);
        
        // Get folder by ID directly
        const folder = DriveApp.getFolderById(CONFIG.FEATURED_ROOMS_FOLDER_ID);
        
        const file = folder.createFile(blob);
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        
        // Use standard Google Drive image viewing URL
        imgUrl = "https://drive.google.com/uc?export=view&id=" + file.getId();
      } catch (e) {
        throw new Error("Failed to upload image: " + e.message);
      }
    }
    
    const row = [
      roomData.location,
      roomData.title,
      imgUrl,
      roomData.badge,
      roomData.badgeStyle,
      roomData.pax,
      roomData.chairs,
      roomData.tables,
      roomData.pcs
    ];
    
    if (roomData.rowNumber) {
      // Update existing
      sheet.getRange(roomData.rowNumber, 1, 1, 9).setValues([row]);
    } else {
      // Create new
      sheet.appendRow(row);
    }
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function deleteFeaturedRoom(rowNumber) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const sheet = ss.getSheetByName(CONFIG.FEATURED_ROOMS_SHEET_NAME);
    if (!sheet) throw new Error("FeaturedRooms sheet not found.");
    
    sheet.deleteRow(rowNumber);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Helper function to trigger Google Drive authorization.
 * Run this function manually from the Apps Script editor to grant necessary permissions.
 */
function authorizeDrive() {
  const folder = DriveApp.getFolderById(CONFIG.REQUEST_LETTERS_FOLDER_ID);
  
  // Explicitly call createFile so Google knows we need full Drive permissions
  const file = folder.createFile("authorization_test.txt", "Safe to delete");
  file.setTrashed(true);
}

/**
 * REGISTRATION / ATTENDANCE FUNCTIONS
 */

function getConfirmedEventsForLocation(location) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const events = [];
    
    // Check Rooms
    const roomSheet = ss.getSheetByName(CONFIG.ROOM_SHEET_NAME);
    if (roomSheet) {
      const data = roomSheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const rowLocation = String(row[2]).trim();
        const eventName = String(row[3]).trim();
        const status = String(row[13]).trim();
        
        if (status === 'Confirmed' && (location === 'ALL' || rowLocation.includes(location)) && eventName) {
          // Avoid duplicates
          if (!events.find(e => e.name === eventName && e.location === rowLocation)) {
            const organizer = String(row[4]).trim();
            const roomType = String(row[7]).trim();
            const start = row[8] instanceof Date ? row[8].toLocaleString() : String(row[8] || '');
            const end = row[9] instanceof Date ? row[9].toLocaleString() : String(row[9] || '');
            
            events.push({ 
                name: eventName, 
                location: rowLocation, 
                type: 'Room',
                roomType: roomType,
                organizer: organizer,
                start: start,
                end: end
            });
          }
        }
      }
    }
    
    // Check Starlink
    const starlinkSheet = ss.getSheetByName(CONFIG.STARLINK_SHEET_NAME);
    if (starlinkSheet) {
      const data = starlinkSheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const rowLocation = String(row[2]).trim();
        const eventName = String(row[3]).trim();
        const status = String(row[11]).trim(); // Status is col L (11) for Starlink
        
        if (status === 'Confirmed' && (location === 'ALL' || rowLocation.includes(location)) && eventName) {
          if (!events.find(e => e.name === eventName && e.location === rowLocation)) {
            const organizer = String(row[4]).trim();
            const start = row[7] instanceof Date ? row[7].toLocaleString() : String(row[7] || '');
            const end = row[8] instanceof Date ? row[8].toLocaleString() : String(row[8] || '');
            
            events.push({ 
                name: eventName, 
                location: rowLocation, 
                type: 'Starlink',
                roomType: 'Starlink Kit',
                organizer: organizer,
                start: start,
                end: end
            });
          }
        }
      }
    }
    
    return { success: true, events: events };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function submitAttendance(data) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    let sheet = ss.getSheetByName(CONFIG.ATTENDANCE_SHEET_NAME);
    
    if (!sheet) {
      sheet = ss.insertSheet(CONFIG.ATTENDANCE_SHEET_NAME);
      const headers = ['Timestamp', 'DTC Location', 'Event Name', 'Full Name', 'Designation / Role', 'Office / Department', 'Province / HUC', 'Email Address', 'Contact Number', 'Age', 'Sex', 'GAD Category'];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, 12).setFontWeight('bold');
    }
    
    const row = [
      new Date(),
      data.location,
      data.eventName,
      data.fullName,
      data.role,
      data.department,
      data.province,
      data.email,
      data.contact,
      data.age,
      data.sex,
      data.gad
    ];
    
    sheet.appendRow(row);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function verifyLocationLogin(location, password) {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const sheet = ss.getSheetByName(CONFIG.ADMIN_CREDENTIALS_SHEET_NAME);
    if (!sheet) return { success: false, error: 'Database error: Credentials sheet missing' };
    
    const data = sheet.getDataRange().getValues();
    if (data.length > 1) {
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const sheetPass = String(row[1]);
        const sheetLoc = String(row[2]).trim();
        
        // Allow if password matches the specific location or the ALL location
        if (sheetPass === password && (sheetLoc === location || sheetLoc === 'ALL')) {
          return { success: true, location: sheetLoc === 'ALL' ? location : sheetLoc };
        }
      }
    }
    return { success: false, error: 'Invalid location or password' };
  } catch (error) {
    return { success: false, error: 'Database error: ' + error.message };
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    let result = {};
    
    switch(payload.action) {
      case 'submitRoomBooking':
        result = submitRoomBooking(payload.data);
        break;
      case 'submitStarlinkBooking':
        result = submitStarlinkBooking(payload.data);
        break;
      case 'verifyAdminLogin':
        result = verifyAdminLogin(payload.data.username, payload.data.password);
        break;
      case 'getAllBookings':
        result = getAllBookings(payload.data.adminLocation);
        break;
      case 'updateBookingStatus':
        result = updateBookingStatus(payload.data.serviceType, payload.data.rowNumber, payload.data.newStatus);
        break;
      case 'getFeaturedRooms':
        result = getFeaturedRooms();
        break;
      case 'saveFeaturedRoom':
        result = saveFeaturedRoom(payload.data);
        break;
      case 'deleteFeaturedRoom':
        result = deleteFeaturedRoom(payload.data.rowNumber);
        break;
      case 'getConfirmedEventsForLocation':
        result = getConfirmedEventsForLocation(payload.data.location);
        break;
      case 'submitAttendance':
        result = submitAttendance(payload.data);
        break;
      case 'verifyLocationLogin':
        result = verifyLocationLogin(payload.data.location, payload.data.password);
        break;
      default:
        result = { success: false, error: 'Unknown action' };
    }
    
    return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.message })).setMimeType(ContentService.MimeType.JSON);
  }
}
