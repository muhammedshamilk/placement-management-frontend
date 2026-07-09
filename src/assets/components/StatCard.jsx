function StatCard({ title, value }) {
    return (
        <div className="col-md-3 mb-4">
            <div className="card shadow border-0">
                <div className="card-body">

                    <h6 className="text-muted">
                        {title}
                    </h6>

                    <h2>
                        {value}
                    </h2>

                </div>
            </div>
        </div>
    );
}

export default StatCard;