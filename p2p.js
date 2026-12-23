/* Manual WebRTC P2P signaling (no server / no Vercel required), matching blackjack.html */
(function (global) {
  const ICE_CONFIG = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
    ],
  };

  class P2PConnection {
    constructor(callbacks = {}) {
      this.pc = null;
      this.channel = null;
      this.isHost = false;
      this.connected = false;
      this.callbacks = callbacks;
    }

    _emitStatus(msg, ok = false) {
      if (this.callbacks.onStatus) this.callbacks.onStatus(msg, ok);
    }

    _setupChannel(channel) {
      this.channel = channel;
      channel.onopen = () => {
        this.connected = true;
        this._emitStatus('Connected!', true);
        if (this.callbacks.onOpen) this.callbacks.onOpen(this.isHost);
      };
      channel.onclose = () => {
        this.connected = false;
        this._emitStatus('Disconnected', false);
        if (this.callbacks.onClose) this.callbacks.onClose();
      };
      channel.onmessage = (e) => {
        try {
          const msg = JSON.parse(e.data);
          if (this.callbacks.onMessage) this.callbacks.onMessage(msg);
        } catch {}
      };
    }

    close() {
      this.connected = false;
      if (this.channel) {
        try { this.channel.close(); } catch {}
        this.channel = null;
      }
      if (this.pc) {
        try { this.pc.close(); } catch {}
        this.pc = null;
      }
    }

    async startHost(onOfferReady) {
      this.close();
      this.isHost = true;
      this.pc = new RTCPeerConnection(ICE_CONFIG);
      const dc = this.pc.createDataChannel('rechess');
      this._setupChannel(dc);

      this.pc.onicecandidate = (e) => {
        if (!e.candidate && onOfferReady) {
          onOfferReady(JSON.stringify(this.pc.localDescription));
        }
      };

      const offer = await this.pc.createOffer();
      await this.pc.setLocalDescription(offer);
      this._emitStatus('Waiting for answer...', false);
    }

    async acceptAnswer(answerText) {
      try {
        const answer = JSON.parse(answerText.trim());
        await this.pc.setRemoteDescription(answer);
        this._emitStatus('Connecting...', false);
        return true;
      } catch {
        this._emitStatus('Invalid answer', false);
        return false;
      }
    }

    async createAnswer(offerText, onAnswerReady) {
      this.close();
      this.isHost = false;
      this.pc = new RTCPeerConnection(ICE_CONFIG);
      this.pc.ondatachannel = (e) => this._setupChannel(e.channel);

      this.pc.onicecandidate = (e) => {
        if (!e.candidate && onAnswerReady) {
          onAnswerReady(JSON.stringify(this.pc.localDescription));
        }
      };

      try {
        const offer = JSON.parse(offerText.trim());
        await this.pc.setRemoteDescription(offer);
        const answer = await this.pc.createAnswer();
        await this.pc.setLocalDescription(answer);
        this._emitStatus('Answer ready – send it back', false);
        return true;
      } catch {
        this._emitStatus('Invalid offer', false);
        return false;
      }
    }

    send(payload) {
      if (this.channel && this.channel.readyState === 'open') {
        this.channel.send(JSON.stringify(payload));
        return true;
      }
      return false;
    }
  }

  global.P2PConnection = P2PConnection;
})(window);
