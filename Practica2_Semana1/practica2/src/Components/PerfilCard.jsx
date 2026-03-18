const ProfileCard = ({ nombre, edad, profesion, ciudad, foto }) => {
  return (
    <div className="card text-center shadow" style={{ width: "300px" }}>
      <img
        src={foto}
        alt={nombre}
        className="card-img-top rounded-circle mx-auto mt-4"
        style={{ width: "100px", height: "100px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title fw-bold">{nombre}</h5>
        <span className="badge bg-primary mb-3">{profesion}</span>
        <ul className="list-group list-group-flush text-start">
          <li className="list-group-item"> <strong>Edad:</strong> {edad} años</li>
          <li className="list-group-item"> <strong>Ciudad:</strong> {ciudad}</li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileCard;