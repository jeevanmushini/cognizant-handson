import React from 'react'

export class Cart extends React.Component {
  render() {
    const { Itemname, Price } = this.props
    return (
      <tr style={{ borderBottom: '1px solid #ddd' }}>
        <td style={{ padding: '10px' }}>{Itemname}</td>
        <td style={{ padding: '10px' }}>${Price}</td>
      </tr>
    )
  }
}

class OnlineShopping extends React.Component {
  render() {
    const items = [
      { id: 1, name: 'Laptop', price: 999.99 },
      { id: 2, name: 'Smart Phone', price: 699.99 },
      { id: 3, name: 'Headphones', price: 149.99 },
      { id: 4, name: 'Keyboard', price: 49.99 },
      { id: 5, name: 'Mouse', price: 29.99 }
    ]

    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: '0 auto' }}>
        <h2>Online Shopping</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '10px' }}>Item Name</th>
              <th style={{ padding: '10px' }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <Cart key={item.id} Itemname={item.name} Price={item.price} />
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

export default OnlineShopping
