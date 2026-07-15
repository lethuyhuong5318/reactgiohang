import React, { Component } from 'react';
import ProductList from './ProductList';
import Modal from './Modal';
import products from '../data.json';

export default class ShoesStore extends Component {
  state = {
    productDetail: null
  }

  setStateModal = (product) => {
    this.setState({
      productDetail: product
    });
  }

  closeModal = () => {
    this.setState({
      productDetail: null
    });
  }

  render() {
    return (
      <div className="container-fluid mt-5 px-5">
        <div className="row">
          <div className="col-2 border-end border-1 mt-5">
            <ul className="nav flex-column">
              <li className="nav-item border-bottom mb-2">
                <a className="nav-link text-dark fs-5 fw-normal py-3 px-0" href="#">Home</a>
              </li>
              <li className="nav-item border-bottom mb-2">
                <a className="nav-link text-dark fs-5 fw-bold py-3 px-0" href="#">Shop</a>
              </li>
            </ul>
          </div>
          <div className="col-10 px-5">
            <h2 className="text-center mb-5 fw-light" style={{ fontSize: '1.8rem' }}>Shoes shop</h2>
            <ProductList productsData={products} setStateModal={this.setStateModal} />
            <Modal content={this.state.productDetail} closeModal={this.closeModal} />
          </div>
        </div>
      </div>
    );
  }
}
