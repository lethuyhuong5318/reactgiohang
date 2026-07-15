import React, { Component } from 'react';

export default class ProductItem extends Component {
  render() {
    const { item, setStateModal } = this.props;
    return (
      <div className="card h-100 border-0">
        <img src={item.image} className="card-img-top w-100" alt={item.name} />
        <div className="card-body px-0 d-flex flex-column">
          <h5 className="card-title fw-normal fs-6 mb-1">{item.name}</h5>
          <p className="card-text fw-bold mb-2">{item.price}$</p>
          <button 
            className="btn btn-dark mt-auto align-self-start rounded-0 px-4 py-2" 
            onClick={() => { setStateModal(item) }}
            style={{ fontSize: '13px' }}
          >
            add to carts <i className="bi bi-cart-fill"></i>
          </button>
        </div>
      </div>
    );
  }
}
