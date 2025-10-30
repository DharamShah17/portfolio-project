import React from 'react';

export default function Projects() {
  return (
    <div className="max-w-4xl mx-auto mt-12 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100 text-center">Projects</h1>

      {/* Deepfake Detection Project Card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6">
        <div className="md:flex md:items-start md:gap-6">
          <div className="md:w-1/2 text-center md:text-left">
           
            <img
              src="/deepfake-demo.png"
              alt="Deepfake Detection Demo"
              className="w-full h-72 md:h-96 object-cover rounded-md mx-auto md:mx-0 border"
            />
          </div>

          <div className="md:flex-1 mt-4 md:mt-0">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Deepfake Detection</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              A deep learning project that detects deepfake videos/images using a convolutional neural network and image forensics techniques. Trained on a curated dataset, the model extracts temporal and spatial features to distinguish real from manipulated media.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full">Python</span>
              <span className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full">TensorFlow</span>
              <span className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full">React</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => window.open('/deepfake-readme.html', '_blank')}
                className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Case Study
              </button>
            </div>

            <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              <p className="mt-2"> <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded"></code></p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 text-gray-500 dark:text-gray-400">
        <p>More projects coming soon.</p>
      </div>
    </div>
  );
}