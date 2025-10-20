/**
 * Generates a styled HTML string for a booking receipt.
 * @param {object} booking - The Mongoose booking document, populated with user and room details.
 * @param {object} settings - The Mongoose settings document with hotel details.
 * @returns {string} A complete HTML document as a string.
 */
export const generateReceiptHtml = (booking, settings) => {
  const { user, room, checkInDate, checkOutDate, totalPrice, createdAt, _id } =
    booking;
  const nights = Math.ceil(
    (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)
  );

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <title>Receipt for Booking #${_id}</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; color: #333; }
        .invoice-box { max-width: 800px; margin: auto; padding: 30px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0, 0, 0, 0.15); font-size: 16px; line-height: 24px; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; }
        h1 { font-size: 45px; line-height: 45px; color: #333; margin: 0; }
        .header-info p { margin: 0; }
        .invoice-details { text-align: right; }
        .bill-to { margin-bottom: 40px; }
        .item-table { width: 100%; border-collapse: collapse; }
        .item-table th, .item-table td { border-bottom: 1px solid #ddd; padding: 12px; text-align: left; }
        .item-table th { background-color: #f7f7f7; font-weight: 600; }
        .total-row td { border-bottom: none; font-weight: bold; font-size: 1.1em; text-align: right; padding-top: 20px; }
        .footer { margin-top: 40px; text-align: center; color: #888; font-size: 0.9em; }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <div class="header">
          <div>
            <h1>Receipt</h1>
            <div class="header-info">
              <p><strong>Booking ID:</strong> ${_id}</p>
              <p><strong>Date Issued:</strong> ${new Date(
                createdAt
              ).toLocaleDateString()}</p>
            </div>
          </div>
          <div class="invoice-details">
            <h2 style="color: #4f46e5; margin: 0;">${settings.hotelName}</h2>
            <p>${settings.address}</p>
            <p>${settings.phone}</p>
          </div>
        </div>

        <div class="bill-to">
          <h4>Billed To:</h4>
          <p>${user.name}</p>
          <p>${user.email}</p>
        </div>

        <table class="item-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Duration</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>${room.name}</strong><br>
                <span style="font-size: 0.9em; color: #666;">${
                  room.type
                } Room</span>
              </td>
              <td>${nights} night(s)</td>
              <td style="text-align: right;">$${(
                nights * room.pricePerNight
              ).toFixed(2)}</td>
            </tr>
            <tr class="total-row">
              <td colspan="2">Total Paid</td>
              <td style="text-align: right;">$${totalPrice.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        <div class="footer">
          <p>Thank you for choosing ${settings.hotelName}!</p>
          <p>This is an automated receipt and does not require a signature.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};
