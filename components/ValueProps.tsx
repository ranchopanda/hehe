
import React from 'react';
import { VALUE_PROPS } from '../constants';

const ValueProps: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {VALUE_PROPS.map((prop) => {
            const Icon = prop.icon;
            return (
              <div key={prop.id} className="flex flex-col items-center text-center">
                <div className="bg-[#eaf3ed] p-4 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-[#1a472a]" />
                </div>
                <h3 className="text-md sm:text-lg font-semibold text-gray-800 mb-1">{prop.title}</h3>
                <p className="text-sm text-gray-500">{prop.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
