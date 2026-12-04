import { PRODUCTS } from '../data/products.js';

export const dealershipFields = [
  { name: 'Name', label: 'Name' },
  { name: 'Phone number', label: 'Phone number', type: 'tel' },
  { name: 'Email', label: 'Email', type: 'email' },
  { name: 'Firm name', label: 'Firm name' },
  { name: 'Type of business', label: 'Type of business' },
  { name: 'Turnover', label: 'Turnover' },
  { name: 'Pincode', label: 'Pincode' },
  { name: 'State', label: 'State', type: 'select', options: 'states' },
  { name: 'City', label: 'City' },
  { name: 'Message', label: 'Message', type: 'textarea', full: true },
];

export const testRideFields = [
  { name: 'Name', label: 'Name' },
  { name: 'Mobile number', label: 'Mobile Number', type: 'tel' },
  { name: 'Email', label: 'Email id', type: 'email' },
  { name: 'State', label: 'State', type: 'select', options: 'states' },
  { name: 'City', label: 'City' },
  { name: 'Locality', label: 'Locality' },
];

export const contactFields = [
  { name: 'Name', label: 'Name' },
  { name: 'Number', label: 'Number', type: 'tel' },
  { name: 'Email', label: 'Email', type: 'email' },
  { name: 'Message', label: 'Message', type: 'textarea', full: true },
];

export const infoFields = [
  { name: 'Name', label: 'Name' },
  { name: 'Number', label: 'Number', type: 'tel' },
  { name: 'Email', label: 'Email', type: 'email' },
  { name: 'Message', label: 'Message', type: 'textarea', full: true },
];

export const quoteFields = (model) => [
  { name: 'Name', label: 'Name' },
  { name: 'Phone', label: 'Phone', type: 'tel' },
  { name: 'Email', label: 'Email', type: 'email' },
  { name: 'Model', label: 'Model', type: 'select', options: PRODUCTS.map((p) => p.name), placeholder: 'Choose a model' },
  { name: 'Battery type', label: 'Battery type', type: 'select', options: ['Lithium ion', 'Lead acid (VRLA)'] },
  { name: 'Battery capacity', label: 'Battery capacity', type: 'select', options: ['28Ah', '30Ah', '40Ah', 'Not sure'] },
  { name: 'Usage', label: 'How will you use it?', type: 'select', options: ['Personal', 'Delivery / commercial', 'Dealer enquiry'] },
  { name: 'State', label: 'State', type: 'select', options: 'states' },
  { name: 'City', label: 'City' },
  { name: 'Quantity', label: 'Quantity', type: 'number' },
  { name: 'Preferred contact method', label: 'Preferred contact method', type: 'segment', options: ['All', 'Email', 'Phone'], full: true },
  { name: 'Message', label: 'Anything else?', type: 'textarea', full: true, required: false },
];
