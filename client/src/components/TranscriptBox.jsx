export default function TranscriptBox({ transcript }) {
  return (
    <div className="transcript">
      {transcript ? (
        transcript
      ) : (
        <span className="transcript__placeholder">
          Your live transcript will appear here…
        </span>
      )}
    </div>
  );
}
