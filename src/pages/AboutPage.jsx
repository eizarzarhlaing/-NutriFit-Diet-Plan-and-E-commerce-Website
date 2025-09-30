const AboutPage = () => {
            return (
                <section className="container mb-5">
                    <h2 className="text-center section-title">About NutriFit</h2>
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <img src="https://images.unsplash.com/photo-1535914254981-b5012eebbd15?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" className="img-fluid rounded shadow" alt="About Us" />
                        </div>
                        <div className="col-md-6">
                            <h3 className="mb-3">Our Mission</h3>
                            <p className="text-muted">At NutriFit, we believe that everyone deserves to live a healthy, fulfilling life. Our mission is to provide personalized diet plans and high-quality fitness products that help our customers achieve their wellness goals.</p>
                            <p className="text-muted">Founded in 2015 by a team of nutritionists and fitness experts, NutriFit has helped thousands of people transform their lives through proper nutrition and exercise.</p>
                            <h3 className="mb-3">Our Team</h3>
                            <p className="text-muted">Our team consists of certified nutritionists, dietitians, personal trainers, and wellness coaches who are passionate about helping you succeed on your fitness journey.</p>
                        </div>
                    </div>
                </section>
            );
        };
        export default AboutPage