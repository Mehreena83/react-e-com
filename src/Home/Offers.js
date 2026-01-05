import { useNavigate } from "react-router-dom";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ImFire } from "react-icons/im";

function Offers() {
  const navigate = useNavigate();
  const navigateProducts = () => {
    navigate("/products");
  };

  const offers = [
    {
      id: 1,
      title: "Unbeatable Offers Under ₹999!",
      image:
        "https://d3jbu7vaxvlagf.cloudfront.net/small/v2/category_media/custom_img_16704055969684.png",
      description:
        "Grab your favorite headphones at unbelievable prices — premium sound, stylish design, and ultimate comfort, all under ₹999! Don’t miss out on these limited-time deals",
      button: "Shop Now",
    },
    {
      id: 2,
      title: "Kitchen & dining range from ₹89!",
      description:
        "Upgrade your kitchen in style with essentials starting at just ₹89 — from cookware to dining must-haves, everything you need for a smart and elegant kitchen!",
      image:
        "https://images.ctfassets.net/wlzmdirin2hy/3w511IDBqBidxFQi7WJ4y6/47a2e39a3a48923471909be0fd8c6d8a/LX_Texas76_HOM_Robinette_06.jpg",
      button: "Grab Offer",
    },
    {
      id: 3,
      title: "Top Rated Picks Refrigerators from ₹9,990!",
      description:
        "Keep your food fresh and beverages cool with energy-efficient refrigerators starting at just ₹9,990 — smart cooling, sleek design, and great savings for every home!",
      image:
        "https://thumbs.dreamstime.com/b/modern-refrigerator-fresh-food-drinks-contemporary-kitchen-setting-sleek-black-displays-organized-shelves-filled-369730261.jpg",
      button: "Explore Now",
    },
    {
      id: 4,
      title: "Upto 75% Off on Women's Dresses",
      description:
        "Refresh your wardrobe with the latest styles — trendy, elegant, and comfortable dresses at up to 75% off. Fashion steals you can’t miss!",
      image:
        "https://img.freepik.com/premium-vector/summer-sale-women-fashion-social-media-post-template-design_596383-200.jpg",
      button: "View Deals",
    },
    {
      id: 5,
      title: "Buy 1 Get 1 Free on Skincare Products",
      description:
        "Pamper your skin for less — grab your favorite skincare essentials and get another absolutely free! Double the glow, double the care!",
      image:
        "https://images.squarespace-cdn.com/content/v1/60177a688480883a9849d9c4/1612758411102-DCBSPGN1YOK02HPNV1DZ/image-asset.jpeg",
      button: "Shop products",
    },
    {
      id: 6,
      title: "Limited Time: Perfumes at 40% Off",
      description:
        "Find your perfect scent and save big! Enjoy 40% off on top fragrances — elegant, fresh, and made to last. Hurry, offer ends soon!",
      image:
        "https://imgix.bustle.com/uploads/image/2024/6/3/2347586c/4z9a9876_lev_g_crop.jpg?w=375&h=434&fit=crop&crop=faces&dpr=2",
      button: "Buy Now",
    },
    {
      id: 7,
      title: "Weekend Special: 60% Off on Hoodies & Sweatshirts",
      description:
        "Wrap up in warmth and style — grab your favorite hoodies and sweatshirts at 60% off before the weekend sale ends!",
      image:
        "https://www.swagify.com/blog/wp-content/uploads/2024/02/A-beautiful-collection-of-hoodies.jpg",
      button: "Shop Now",
    },
    {
      id: 8,
      title: "Spa-at-Home Kits Starting ₹399",
      description:
        "Relax, refresh, and rejuvenate at home with premium spa kits starting at just ₹399 — your self-care time made easy!",
      image:
        "https://myselfloveboxuk.com/cdn/shop/files/Home_Spa_Pamper_Kit_for_her_Send_Spa_Gift_Boxes_For_Women.jpg?v=1756468551&width=1946",
      button: "Buy Now",
    },
    {
      id: 9,
      title: "Up to 45% Off on Bedsheets & Blankets",
      description:
        "Add comfort and style to your bedroom with cozy blankets and soft bedsheets — now up to 45% off for a limited time!",
      image:
        "https://i.pinimg.com/736x/d3/c2/44/d3c24487f3e70a3f43e4b5a72d0e0b51.jpg",
      button: "Buy Now",
    },
  ];

  return (
    <div className="container py-5">
      <h2
        className="text-center mb-4 fw-bold text-uppercase"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        Special Offers <ImFire size={25} color="red" />
      </h2>
      <div className="row">
        {offers.map((offer) => (
          <div key={offer.id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <img
                onClick={navigateProducts}
                src={offer.image}
                alt={offer.title}
                height={250}
                width={300}
                style={{
                  objectFit: "cover",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
                className="card-img-top"
              />
              <div className="card-body  d-flex flex-column justify-content-between text-center">
                <div>
                  <h5 className="card-title fw-bold">{offer.title}</h5>
                  <p className="card-text text-muted">{offer.description}</p>
                </div>
                <button
                  onClick={navigateProducts}
                  className="btn btn-primary mt-3"
                >
                  {offer.button}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
