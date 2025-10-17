
import React from 'react';
import { TESTIMONIALS } from '../constants';

const QuoteIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-300" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M6.5 10c0-2.481 2.019-4.5 4.5-4.5h.5c.276 0 .5.224.5.5v3c0 .276-.224.5-.5.5h-1.5c-.827 0-1.5.673-1.5 1.5V17c0 .276-.224.5-.5.5h-1c-.276 0-.5-.224-.5-.5v-7zm10 0c0-2.481 2.019-4.5 4.5-4.5h.5c.276 0 .5.224.5.5v3c0 .276-.224.5-.5.5h-1.5c-.827 0-1.5.673-1.5 1.5V17c0 .276-.224.5-.5.5h-1c-.276 0-.5-.224-.5-.5v-7z"/>
    </svg>
);


const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#f7f5ef] py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-gray-600">The highest praise comes from those we serve.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow-lg flex flex-col">
              <QuoteIcon className="mb-4" />
              <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
              <div className="flex items-center mt-auto">
                <img className="w-12 h-12 rounded-full object-cover mr-4" src={testimonial.avatarUrl} alt={testimonial.author} />
                <div>
                  <p className="font-semibold text-gray-800">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
