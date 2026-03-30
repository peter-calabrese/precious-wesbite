import "./Timeline.css";
import TimelineCard from "../../../components/TimelineCard";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { apiClient } from "../../../lib/api";
import { AudioPlayer } from "../../../components/AudioPlayer";
import audio from "../../../assets/our_song.mp3";

export const Route = createFileRoute("/_authenticated/timeline/")({
  component: Timeline,
});
interface Image {
  imageTaken: string;
  imageUrl: string;
}

interface Metadata {
  title: string;
  description: string;
  image: Image;
}

function Timeline() {
  const [data, setData] = useState<Metadata[]>([]);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const fetchImages = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient("/api/images", {credentials:'include'});
        setData(await response.json());
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchImages();
  }, []);
const signOut = async() =>{
const res = await apiClient("/api/auth/logout", { credentials: "include",method:"post" });
 if (res.ok) {
  //  await router.invalidate();
   navigate({ to: "/Login", replace: true });
 }
}
  return (
    <div className="container">
      <button
        className="logout-button"
        style={{
          position: "absolute",
          top: 8,
          right: 8,
        }}
        onClick={signOut}
      >
        Logout
      </button>
      <AudioPlayer audioSrc={audio} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <h1>Happy Anniversary Precious</h1>
        <p className="timelineMessage">
          I wanted to create a timeline of our time together over the last year,
          enjoy this trip down memory lane. I love you more than words can
          express. ❤️♾️
        </p>
      </div>
      {isLoading && (
        <div style={{ textAlign: "center" }}>Grabbing our memories...</div>
      )}
      <div className={isLoading ? "heartbeatLoading" : "timelineContainer"}>
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "2rem",
            }}
          >
            <span>🧡</span>
          </div>
        ) : (
          data.length > 0 && [
            data?.map(
              (
                { description, image: { imageUrl, imageTaken }, title },
                index,
              ) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <TimelineCard
                    position={index % 2 === 0 ? "left" : "right"}
                    title={title}
                    date={imageTaken}
                    description={description}
                    image={imageUrl}
                  />
                </div>
              ),
            ),
          ]
        )}
      </div>
      {data.length > 0 && (
        <div className="trailingMessage">
          <p>
            And with that, we're off to the next adventure! This last year has
            been filled with so many memories and so much love. Thank you for
            being my bestfriend, my other half, my soulmate. I love you more
            than words could ever express. Per Sempre Tuo ❤️♾️
          </p>
        </div>
      )}
    </div>
  );
}
