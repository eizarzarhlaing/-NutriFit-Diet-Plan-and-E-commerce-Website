const FeaturesSection = () => {
            return (
                <section className="container mb-5">
                    <h2 className="text-center section-title">Why Choose NutriFit</h2>
                    <div className="row text-center">
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 border-0">
                                <div className="card-body">
                                    <i className="fas fa-utensils feature-icon"></i>
                                    <h3 className="h4">Personalized Diet Plans</h3>
                                    <p className="text-muted">Customized meal plans based on your body metrics and fitness goals</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 border-0">
                                <div className="card-body">
                                    <i className="fas fa-dumbbell feature-icon"></i>
                                    <h3 className="h4">Exercise Recommendations</h3>
                                    <p className="text-muted">Tailored workout routines that complement your diet plan</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 border-0">
                                <div className="card-body">
                                    <i className="fas fa-truck feature-icon"></i>
                                    <h3 className="h4">Quality Supplements</h3>
                                    <p className="text-muted">Premium fitness products delivered to your doorstep</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        };
export default FeaturesSection        