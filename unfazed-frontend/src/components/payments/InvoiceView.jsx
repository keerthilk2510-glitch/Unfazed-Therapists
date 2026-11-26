export default function InvoiceView({ invoice }) {
  return (
    <div className="card">
      <div className="invoice-head">
        <div>
          <h3>Invoice #{invoice.number}</h3>
          <p className="muted">{new Date(invoice.date).toLocaleDateString()}</p>
        </div>
        <span className={`status ${invoice.status.toLowerCase()}`}>{invoice.status}</span>
      </div>

      <table>
        <tbody>
          <tr>
            <td>{invoice.description}</td>
            <td>${invoice.amount}</td>
          </tr>
          <tr>
            <td>Tax</td>
            <td>${invoice.tax}</td>
          </tr>
          <tr className="total">
            <td>Total</td>
            <td>${(invoice.amount + invoice.tax).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}