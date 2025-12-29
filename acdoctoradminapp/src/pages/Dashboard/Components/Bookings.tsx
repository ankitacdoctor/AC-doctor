import React from 'react';

const bookings = [
  {
    id: 'ACDC01234',
    user: 'Arlene McCoy',
    tech: 'Dianne Russell',
    contact: '(229) 555-0109',
    slot: '04/01/2025 - 2nd',
    payment: 'Paid',
  },
  {
    id: 'ACDC01234',
    user: 'Jane Cooper',
    tech: 'Ralph Edwards',
    contact: '(229) 555-0109',
    slot: '04/01/2025 - 1st',
    payment: 'Pending',
  },
  {
    id: 'ACDC01234',
    user: 'Bessie Cooper',
    tech: 'Floyd Miles',
    contact: '(229) 555-0109',
    slot: '04/01/2025 - 1st',
    payment: 'Pending',
  },
  {
    id: 'ACDC01234',
    user: 'Esther Howard',
    tech: 'Arlene McCoy',
    contact: '(229) 555-0109',
    slot: '04/01/2025 - 1st',
    payment: 'Unpaid',
  },
];

const paymentColors = {
  Paid: '#68D464',
  Pending: '#FFCA50',
  Unpaid: '#DE4545',
};

export function DashboardBookings() {
  return (
    <div
      style={{
        background: '#181818',
        borderRadius: 18,
        // padding: '20px 14px 14px 14px',
        color: '#F6F6F6',
        fontFamily: 'Inter, Arial, sans-serif',
        boxShadow: '0 2px 24px #00000044',
      }}
    >
      <div
        style={{
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 14,
          letterSpacing: 0.2,
          padding: '20px 14px 14px 14px',
        }}
      >
        All Bookings
      </div>
      <div style={{ height: 10 }} /> {/* Top gap above table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr
            style={{
              background: '#232323',
              color: '#D6D6D6',
              fontSize: 13,
              fontWeight: 500,
              textAlign: 'center',
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
            }}
          >
            <th style={{ padding: '10px 0', borderTopLeftRadius: 8 }}>
              Booking ID
            </th>
            <th style={{ padding: '10px 0' }}>User Name</th>
            <th style={{ padding: '10px 0' }}>Technician Name</th>
            <th style={{ padding: '10px 0' }}>User Contact</th>
            <th style={{ padding: '10px 0' }}>Booking Slot</th>
            <th style={{ padding: '10px 0', borderTopRightRadius: 8 }}>
              Payment
            </th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((row, i) => (
            <React.Fragment key={i}>
              {/* Always show a gap before each row, including first */}
              <tr>
                <td
                  colSpan={6}
                  style={{
                    height: 8,
                    background: 'transparent',
                    padding: 0,
                    border: 'none',
                  }}
                ></td>
              </tr>
              <tr
                style={{
                  background: '#181818',
                  borderTop: '1px solid #232323',
                  borderBottom: '1px solid #232323',
                }}
              >
                <td
                  style={{
                    padding: '8px 0',
                    fontSize: 15,
                    color: '#8A8D91',
                    textAlign: 'center',
                    border: 'none',
                  }}
                >
                  {row.id}
                </td>
                <td
                  style={{
                    padding: '8px 0',
                    fontSize: 15,
                    color: '#8A8D91',
                    textAlign: 'center',
                    border: 'none',
                  }}
                >
                  {row.user}
                </td>
                <td
                  style={{
                    padding: '8px 0',
                    fontSize: 15,
                    color: '#8A8D91',
                    textAlign: 'center',
                    border: 'none',
                  }}
                >
                  {row.tech}
                </td>
                <td
                  style={{
                    padding: '8px 0',
                    fontSize: 15,
                    color: '#8A8D91',
                    textAlign: 'center',
                    border: 'none',
                  }}
                >
                  {row.contact}
                </td>
                <td
                  style={{
                    padding: '8px 0',
                    fontSize: 15,
                    color: '#8A8D91',
                    textAlign: 'center',
                    border: 'none',
                  }}
                >
                  {row.slot}
                </td>
                <td
                  style={{
                    padding: '8px 0',
                    fontSize: 15,
                    color: '#8A8D91',
                    textAlign: 'center',
                    border: 'none',
                  }}
                >
                  <span
                    style={{
                      color:
                        paymentColors[
                          row.payment as keyof typeof paymentColors
                        ],
                      fontWeight: 500,
                    }}
                  >
                    {row.payment}
                  </span>
                </td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <div style={{ height: 12 }} /> {/* Bottom gap below table */}
    </div>
  );
}
