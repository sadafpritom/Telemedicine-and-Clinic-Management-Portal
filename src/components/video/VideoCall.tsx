import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Phone, 
  Monitor, 
  MessageCircle,
  Settings,
  Volume2,
  PhoneOff
} from 'lucide-react';

const VideoCall: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const handleEndCall = () => {
    setIsCallActive(false);
    // In a real app, this would disconnect the call
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
  };

  if (!isCallActive) {
    return (
      <div className="p-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <PhoneOff className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            Call Ended
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The video call has been disconnected.
          </p>
          <button
            onClick={() => setIsCallActive(true)}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
          >
            Start New Call
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg">
        {/* Video Container */}
        <div className="relative h-96 md:h-[500px]">
          {/* Main Video (Doctor) */}
          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            {isVideoOn ? (
              <img
                src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Dr. Sarah Wilson"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-white text-center">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <VideoOff className="w-12 h-12" />
                </div>
                <p className="text-lg font-medium">Dr. Sarah Wilson</p>
                <p className="text-sm opacity-75">Video is off</p>
              </div>
            )}
            
            {/* Patient Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-32 h-24 bg-gray-800 rounded-lg overflow-hidden border-2 border-white/20">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="John Doe"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1 left-1 text-xs text-white bg-black/50 px-1 rounded">
                You
              </div>
            </div>

            {/* Call Info */}
            <div className="absolute top-4 left-4 text-white">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm">Recording</span>
              </div>
              <div className="text-sm mt-1 opacity-75">
                Call Duration: 15:42
              </div>
            </div>

            {/* Mute Indicator */}
            {isMuted && (
              <div className="absolute bottom-20 left-4">
                <div className="bg-red-500 text-white px-2 py-1 rounded-lg text-xs flex items-center space-x-1">
                  <MicOff className="w-3 h-3" />
                  <span>Muted</span>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-3">
              <button
                onClick={toggleMute}
                className={`p-3 rounded-full transition-colors duration-200 ${
                  isMuted 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {isMuted ? (
                  <MicOff className="w-5 h-5 text-white" />
                ) : (
                  <Mic className="w-5 h-5 text-white" />
                )}
              </button>

              <button
                onClick={toggleVideo}
                className={`p-3 rounded-full transition-colors duration-200 ${
                  !isVideoOn 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {isVideoOn ? (
                  <Video className="w-5 h-5 text-white" />
                ) : (
                  <VideoOff className="w-5 h-5 text-white" />
                )}
              </button>

              <button className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors duration-200">
                <Monitor className="w-5 h-5 text-white" />
              </button>

              <button className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors duration-200">
                <MessageCircle className="w-5 h-5 text-white" />
              </button>

              <button 
                onClick={() => setShowSettings(!showSettings)}
                className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors duration-200"
              >
                <Settings className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={handleEndCall}
                className="p-3 bg-red-500 hover:bg-red-600 rounded-full transition-colors duration-200"
              >
                <Phone className="w-5 h-5 text-white rotate-135" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Panel */}
        <div className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Video Consultation with Dr. Sarah Wilson
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Internal Medicine • Scheduled: 30 minutes
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-gray-500" />
                <div className="w-20 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <div className="w-3/4 h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
              
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Connection: Excellent
              </div>
            </div>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
            <h4 className="font-medium text-gray-900 dark:text-white mb-4">
              Call Settings
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Camera
                </label>
                <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option>Default Camera</option>
                  <option>External Webcam</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Microphone
                </label>
                <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option>Default Microphone</option>
                  <option>Headset Mic</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Call Notes */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Call Notes
        </h3>
        <textarea
          placeholder="Add notes about this consultation..."
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
          rows={4}
        ></textarea>
        <div className="flex justify-end mt-4">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;