const services = [
  {
    title: "Oil Change",
    price: "200 SAR",
    image:
      "https://images.pexels.com/photos/4489735/pexels-photo-4489735.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Brake Service",
    price: "350 SAR",
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dry Cleaning",
    price: "400 SAR",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Car Wash",
    price: "150 SAR",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Computer Diagnosis",
    price: "250 SAR",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Window Tinting",
    price: "600 SAR",
    image:
      "https://images.pexels.com/photos/1638459/pexels-photo-1638459.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function Services() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-5" style={{ color: "#1e1e1e" }}>
        Our Services
      </h2>
      <div className="row g-4">
        {services.map((service, index) => (
          <div key={index} className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm car-card">
              <img
                src={service.image}
                className="card-img-top"
                alt={service.title}
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title fw-bold">{service.title}</h5>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="h5 mb-0" style={{ color: "#f5a623" }}>
                    {service.price}
                  </span>
                  <button className="btn btn-custom px-4">Book</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
