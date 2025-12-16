let Gallery = {
  render: async () => {
    let view = /*html*/ `
        <div class="card border-0 col-lg-12 text-content">          
          <div class="col-md-12 lazy-loading-container">
            <h1>
              Enjoy the scenery
            </h1>
            <div class="image-box">
              <img class="" 
                src="/images/gallery/1.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="" 
                src="/images/gallery/2.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class=""  
                src="/images/gallery/3.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="lzy_img"  
                src="/images/gallery/4.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="lzy_img"  
                src="/images/gallery/5.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="lzy_img"  
                src="/images/gallery/6.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="lzy_img"  
                src="/images/gallery/6.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="lzy_img"  
                src="/images/gallery/8.jpg" loading="lazy">
            </div>
            <div class="image-box">
              <img class="lzy_img"  
                src="/images/gallery/9.jpg" loading="lazy">
            </div>
          </div>          
        </div>
    `;
    return view;
  },
  after_render: async () => {
    
  },
};

export default Gallery;