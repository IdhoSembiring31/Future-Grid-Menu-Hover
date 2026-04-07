import React, { useEffect } from 'react';
import './App.css';

function App() {
  
  
  useEffect(() => {
    const imgContainer = document.querySelector('.imgContainer');
    const imgBlocks = document.querySelector('.imgBlocks');

    const resetDuration = 300;
    const blockSize = 56;

    // Pastikan elemennya ada sebelum lanjut
    if (imgContainer && imgBlocks) {
      const imgContainerWidth = imgContainer.offsetWidth;
      const imgContainerHeight = imgContainer.offsetHeight;

      const numCols = Math.floor(imgContainerWidth / blockSize);
      const numRows = Math.floor(imgContainerHeight / blockSize);

      imgBlocks.style.gridTemplateColumns = `repeat(${numCols}, 1fr)`;
      imgBlocks.style.gridTemplateRows = `repeat(${numRows}, 1fr)`;
      
      
      imgBlocks.innerHTML = '';

      for (let i = 0; i < numCols * numRows; i++) {
        const block = document.createElement('div');
        block.classList.add('blocks');
        
        let timeoutId;
        block.addEventListener('mouseover', () => {
          clearTimeout(timeoutId);
          block.classList.add('active');
          
          timeoutId = setTimeout(() => {
            block.classList.remove('active');
          }, resetDuration);
        });

        imgBlocks.appendChild(block);
      }
    }
  }, []); 

  return (
    <main className='container'>
      <div className="textbox">
        <h1>Me<span>n</span>u</h1>
        <h1>H<span>o</span>ve<span>r</span></h1>
      </div>
      <div className="imgContainer">
        <img src="/picture-1.jpg" alt="Description" />
        <div className="imgOverlay"></div>
        <div className="imgBlocks"></div>
      </div>
    </main>
  );
}

export default App;