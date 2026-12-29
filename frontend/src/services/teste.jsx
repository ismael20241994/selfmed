import { useEffect, useState } from "react";
import { soundManager } from "./soundManager";

function CallSimulator() {
  const [audioReady, setAudioReady] = useState(false);
  const [calling, setCalling] = useState(false);

  // Primeiro contacto do utilizador desbloqueia o AudioContext
  const enableAudio = async () => {
    await soundManager.init();
    setAudioReady(true);
  };

  // Estado da chamada controla o ringtone
  useEffect(() => {
    if (calling && audioReady) {
      soundManager.startRingtone();
    } else {
      soundManager.stopRingtone();
    }

    return () => {
      soundManager.stopRingtone();
    };
  }, [calling, audioReady]);

  // Limpa o AudioContext quando o componente desmontar
  useEffect(() => {
    return () => {
      soundManager.destroy();
    };
  }, []);

  return (
    <div>
      <h2>Simulador de chamada</h2>

      {!audioReady && (
        <button onClick={enableAudio}>
          Ativar sons 🔊
        </button>
      )}

      <br />
      <br />

      <button
        disabled={!audioReady}
        onClick={() => setCalling(true)}
      >
        📞 Nova chamada
      </button>

      <button
        disabled={!calling}
        onClick={() => setCalling(false)}
      >
        ❌ Cancelar chamada
      </button>

      <p>
        Estado:{" "}
        <strong>
          {calling ? "Chamando..." : "Sem chamada"}
        </strong>
      </p>
    </div>
  );
}

export default CallSimulator;