import api from './api';

const rfqService = {
  getRFQs: async (params) => {
    const response = await api.get('/rfqs', { params });
    return response.data;
  },

  getRFQById: async (id) => {
    const response = await api.get(`/rfqs/${id}`);
    return response.data;
  },

  createRFQ: async (rfqData) => {
    const response = await api.post('/rfqs', rfqData);
    return response.data;
  },

  getQuotationsForRFQ: async (rfqId) => {
    const response = await api.get(`/rfqs/${rfqId}/quotations`);
    return response.data;
  },

  compareQuotations: async (rfqId) => {
    const response = await api.get(`/rfqs/${rfqId}/compare`);
    return response.data;
  },

  acceptQuotation: async (quotationId) => {
    const response = await api.post(`/quotations/${quotationId}/accept`);
    return response.data;
  },

  rejectQuotation: async (quotationId) => {
    const response = await api.post(`/quotations/${quotationId}/reject`);
    return response.data;
  },

  submitQuotation: async (rfqId, quotationData) => {
    const response = await api.post(`/rfqs/${rfqId}/quotations`, quotationData);
    return response.data;
  }
};

export default rfqService;
