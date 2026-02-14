import React from 'react';
import { FaCode, FaMobileAlt, FaDatabase, FaCloud } from 'react-icons/fa';
import services from './data/services.json';

const Services = () => {
  const iconMap = {
    FaCode: FaCode,
    FaMobileAlt: FaMobileAlt,
    FaDatabase: FaDatabase,
    FaCloud: FaCloud,
  };

  return (
    <div className="container services" id="services">
      <h1>Services</h1>
      <div className="services-grid">
        {services.map((service) => {
          const IconComponent = iconMap[service.icon];
          return (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <IconComponent />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
