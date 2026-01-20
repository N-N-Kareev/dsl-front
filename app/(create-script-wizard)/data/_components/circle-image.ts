import { ComponentConfig } from '../elements';

export const CircleImage: ComponentConfig = {
  id: 'circle-image',
  type: 'circle-image',
  label: 'Circle Image',
  category: 'Media',
  content: {
    tagName: 'div',
    attributes: { class: 'circle-image-wrapper' },
    components: [
      {
        tagName: 'img',
        attributes: {
          class: 'circle-image',
          src: '/images/CircleAltImage.svg',
          alt: 'Circle Image'
        },
        draggable: false
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 13.5C14.0711 13.5 15.75 11.8211 15.75 9.75C15.75 7.67894 14.0711 6 12 6C9.92894 6 8.25 7.67894 8.25 9.75C8.25 11.8211 9.92894 13.5 12 13.5Z" fill="white"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 24C18.6275 24 24 18.6275 24 12C24 5.37258 18.6275 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6275 5.37258 24 12 24ZM9 15C7.20436 15 5.65436 16.0518 4.9324 17.5728C3.72227 16.0401 3 14.1044 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 14.1044 20.2778 16.0401 19.0676 17.5728C18.3456 16.0518 16.7957 15 15 15H9Z" fill="white"/>
  </svg>
  `,
  traits: [
    {
      id: 'selectImage',
      name: 'selectImage',
      label: 'Select Image',
      type: 'file',
      changeProp: true,
      accept: 'image/*'
    }
  ],
  styles: `
      .circle-image-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 16px;
        max-width: 200px;
        margin: 0 auto;
      }
      .circle-image {
        flex:1;
        max-width: 100%;
        max-height: 100%;
        object-fit: cover;
        border-radius: 50%;
        border: 2px solid #e2e8f0;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
    `,
  script: `
      function updateImage(model) {
        console.log('updateImage called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const img = wrapper.querySelector('.circle-image');
        if (!img) {
          console.error('Image element not found');
          return;
        }
        const selectImageTrait = model.getTrait('selectImage');
        const altTrait = model.getTrait('alt');
        if (selectImageTrait && selectImageTrait.getValue()) {
          const file = selectImageTrait.getValue();
          if (file instanceof File) {
            const reader = new FileReader();
            reader.onload = (e) => {
              img.src = e.target.result;
              console.log('Image updated with new file:', e.target.result);
            };
            reader.onerror = (e) => {
              console.error('Error reading file:', e);
            };
            reader.readAsDataURL(file);
          } else if (typeof file === 'string' && file.startsWith('data:image')) {
            img.src = file;
            console.log('Image updated with data URL:', file);
          }
        }
        if (altTrait) {
          img.alt = altTrait.getValue() || 'Circle Image';
          console.log('Alt text updated:', img.alt);
        }
      }
      if (model && model.getEl()) {
        updateImage(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change:selectImage change:alt', () => {
        console.log('Model traits changed:', model.changed);
        updateImage(model);
      });
    `,
  styleConfig: {
    sectors: [
      {
        id: 'dimension',
        name: 'Dimension',
        open: true,
        properties: [
          {
            id: 'width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 150,
            selector: '.circle-image'
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%'],
            default: 150,
            selector: '.circle-image'
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            units: ['px', '%'],
            default: 100,
            selector: '.circle-image'
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            units: ['px', '%'],
            default: 100,
            selector: '.circle-image'
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            units: ['px', '%'],
            default: 200,
            selector: '.circle-image'
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            units: ['px', '%'],
            default: 200,
            selector: '.circle-image'
          },
          {
            id: 'border-radius',
            name: 'Radius',
            property: 'border-radius',
            type: 'number',
            units: ['%', 'px'],
            default: 50,
            selector: '.circle-image'
          }
        ]
      }
    ]
  }
};
