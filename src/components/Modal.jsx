import React, { Component } from 'react';

export default class Modal extends Component {
  render() {
    const { content, closeModal } = this.props;
    if (!content) return null;

    return (
      <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.6)' }} tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="modal-header bg-dark text-white border-0">
              <h5 className="modal-title fw-bold">Product Details</h5>
              <button type="button" className="btn-close btn-close-white" onClick={closeModal}></button>
            </div>
            <div className="modal-body p-4">
              <div className="row align-items-center">
                <div className="col-md-5 text-center mb-4 mb-md-0">
                  <img src={content.image} className="img-fluid rounded" alt={content.name} style={{ maxHeight: '300px', objectFit: 'contain' }} />
                </div>
                <div className="col-md-7">
                  <h3 className="fw-bold mb-3">{content.name}</h3>
                  <div className="table-responsive">
                    <table className="table table-borderless table-sm mb-0">
                      <tbody>
                        <tr>
                          <td className="text-muted fw-semibold" style={{ width: '130px' }}>Alias</td>
                          <td className="fw-medium">{content.alias}</td>
                        </tr>
                        <tr>
                          <td className="text-muted fw-semibold">Price</td>
                          <td className="fw-bold text-danger fs-5">${content.price}</td>
                        </tr>
                        <tr>
                          <td className="text-muted fw-semibold">Description</td>
                          <td>{content.description}</td>
                        </tr>
                        <tr>
                          <td className="text-muted fw-semibold">Short Desc</td>
                          <td>{content.shortDescription}</td>
                        </tr>
                        <tr>
                          <td className="text-muted fw-semibold">Quantity In Stock</td>
                          <td><span className="badge bg-success px-3 py-2">{content.quantity}</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer border-0 bg-light">
              <button type="button" className="btn btn-secondary px-4 py-2" onClick={closeModal}>Close</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
