const ImageLoop = () => {
  const images = [
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332551/IMG_9923_ad8ip0.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332551/IMG_9986_mm65ak.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332547/IMG_9777_qcc9mg.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332547/IMG_9870_u2lgxp.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332546/IMG_9588_cuwqvr.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332544/IMG_9548_d6oocp.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332544/IMG_9493_luh5l8.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332543/IMG_9485_iipon0.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332539/IMG_0115_ajubpg.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332538/IMG_0097_krlume.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332511/IMG_0071_diikrc.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332483/IMG_0055_vj2dbt.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332482/IMG_0039_pfxwxo.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332480/FB_IMG_1755008623168_x2kamb.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332480/FB_IMG_1755008614906_ln83hc.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332480/FB_IMG_1755008599308_gvzqfm.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332475/FB_IMG_1755006765868_i30of9.jpg',
    'https://res.cloudinary.com/dpzxdmqqg/image/upload/v1755332475/FB_IMG_1755006744890_wngmle.jpg'
  ];

  return (
    <section className="image-loop-section w-full overflow-hidden bg-background py-2">
      <div className="image-loop-container">
        <div className="image-loop-track">
          {/* First set of images */}
          {images.map((image, index) => (
            <div key={`set1-${index}`} className="image-loop-item">
              <img
                src={image}
                alt={`EJ & Krizza moment ${index + 1}`}
                className="image-loop-img"
                loading="lazy"
                data-testid={`img-loop-${index + 1}`}
              />
            </div>
          ))}
          {/* Duplicate set for seamless looping */}
          {images.map((image, index) => (
            <div key={`set2-${index}`} className="image-loop-item">
              <img
                src={image}
                alt={`EJ & Krizza moment ${index + 1} duplicate`}
                className="image-loop-img"
                loading="lazy"
                data-testid={`img-loop-dup-${index + 1}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageLoop;