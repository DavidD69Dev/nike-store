import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-center mb-8">À Propos de Nike Store</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-gray-900 mb-6">
            Bienvenue sur Nike Store, votre destination premium pour les chaussures Nike authentiques.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Notre Histoire</h2>
          <p className="text-gray-900 mb-6">
            Fondé en 2025 par des passionnés de sneakers, Nike Store est rapidement devenu une référence 
            pour les collectionneurs et amateurs de la marque.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Notre Mission</h2>
          <p className="text-gray-900 mb-6">
            Offrir les modèles Nike les plus exclusifs et tendances, avec un service client exceptionnel 
            et une garantie d'authenticité à 100%.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;