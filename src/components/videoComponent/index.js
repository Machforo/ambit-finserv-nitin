const VideoComponent = ({url}) => {
    return (
        <div className="flex justify-center items-center mb-5">
        <iframe
          width="1260"
          height="450"
          src={url}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    );
  };
  
  export default VideoComponent;
  