{ pkgs }: {
  # Node 22.18 or newer, plus ffmpeg for audio/video commands.
  deps = [ pkgs.nodejs_22 pkgs.ffmpeg ];
}
