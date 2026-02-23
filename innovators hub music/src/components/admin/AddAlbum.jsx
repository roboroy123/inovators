import React, { useState } from "react";
import Spinner from "../../helpers/Spinner";
import { doc, setDoc } from "firebase/firestore";
import { __DB } from "../../backend/FirebaseConfig";

const AddAlbum = () => {
  let [isLoading, setIsLoading] = useState(false);
  let [album, setAlbum] = useState({
    albumTitle: "",
    albumPoster: null,
    albumReleaseDate: "",
    albumLanguage: "",
    albumDescription: "",
  });

  let {
    albumTitle,
    albumPoster,
    albumReleaseDate,
    albumLanguage,
    albumDescription,
  } = album;

  let handleAlbumChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setAlbum({ ...album, [key]: value });
  };

  let handleAlbumPosterChange = (e) => {
    let file = e.target.files[0];
    setAlbum({ ...album, albumPoster: file });
  };

  let initialSongData = {
    songName: "",
    songFile: null,
    songThumbnail: null,
    songSingers: "",
    songMood: "",
    songDirector: "",
  };

  let [songs, setSongs] = useState([initialSongData]);

  let addSongs = () => {
    setSongs([...songs, { ...initialSongData }]);
  };

  let removeSong = (ind) => {
    let newSongs = songs.filter((value, index) => index !== ind);
    setSongs(newSongs);
  };

  let handleSongChange = (e, index) => {
    let value = e.target.value;
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = value;
    setSongs(copy);
  };

  let handleSongFileChange = (e, index) => {
    let file = e.target.files[0];
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = file;
    setSongs(copy);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      let albumPosterData = new FormData();
      albumPosterData.append("file", albumPoster);
      albumPosterData.append("upload_preset", "Innovators hub music");

      let posterResponse = await fetch(
        "https://api.cloudinary.com/v1_1/dnjzbcrh4/image/upload",
        {
          method: "POST",
          body: albumPosterData,
        }
      );

      let posterResult = await posterResponse.json();
      let albumId = posterResult.asset_id;
      let albumPosterURL = posterResult.url;

      let albumData = {
        albumId: albumId,
        albumTitle: albumTitle,
        albumPoster: albumPosterURL,
        albumReleaseDate: albumReleaseDate,
        albumLanguages: albumLanguage,
        albumDescription: albumDescription,
      };
      console.log(albumData);

      let songData = [];
      await Promise.all(
        songs.map(async (value, index) => {
          let songThumbnailData = new FormData();
          songThumbnailData.append("file", value.songThumbnail);
          songThumbnailData.append("upload_preset", "Innovators hub music");

          let songThumbnailResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dnjzbcrh4/image/upload",
            {
              method: "POST",
              body: songThumbnailData,
            }
          );

          let songThumbnailResult = await songThumbnailResponse.json();
          let songThumbnailURL = songThumbnailResult.url;

          let songFileData = new FormData();
          songFileData.append("file", value.songFile);
          songFileData.append("upload_preset", "Innovators hub music");

          let songFileResponse = await fetch(
           "https://api.cloudinary.com/v1_1/dnjzbcrh4/upload",
            {
              method: "POST",
              body: songFileData,
            }
          );
          let songFileResult = await songFileResponse.json();

          let songFileURL = songFileResult.url;
          let songFileFormat = songFileResult.format;
          let songFileBytes = songFileResult.bytes;
          let songFileId = songFileResult.asset_id;
          let songFileDuration = songFileResult.duration;

          let songPayload = {
            songId: songFileId,
            songName: value.songName,
            songURL: songFileURL,
            songThumbnailURL: songThumbnailURL,
            songFormat: songFileFormat,
            songBytes: songFileBytes,
            songDuration: songFileDuration,
            songSingers: value.songSingers,
            songMood: value.songMood,
            songDirector: value.songDirector,
          };
          songData.push(songPayload);
        })
      );

      let payload = { ...albumData, songs: songData };
      console.log(payload);

      let album_collection = doc(__DB, "album_collection", albumData.albumId);
      await setDoc(album_collection, payload);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="min-h-screen w-full bg-gradient-to-br from-gray-900 to-gray-800 p-6 flex justify-center items-start">
      <article className="w-full max-w-4xl bg-gray-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-center text-2xl font-bold text-white mb-6">
          Add Album
        </h2>
        <form className="mt-3 space-y-6" onSubmit={handleSubmit}>
          <h3 className="text-xl font-semibold text-white">Album details</h3>
          <article className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-2 flex-col">
              <label
                htmlFor="albumTitle"
                className="block text-sm font-medium text-gray-300"
              >
                Album Title
              </label>
              <input
                type="text"
                id="albumTitle"
                placeholder="Enter album title"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 "
                value={albumTitle}
                name="albumTitle"
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex gap-2 flex-col">
              <label
                htmlFor="albumPoster"
                className="block text-sm font-medium text-gray-300"
              >
                Album Poster
              </label>
              <input
                type="file"
                id="albumPoster"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                name="albumPoster"
                onChange={handleAlbumPosterChange}
              />
            </div>
            <div className="flex gap-2 flex-col">
              <label
                htmlFor="albumReleaseDate"
                className="block text-sm font-medium text-gray-300"
              >
                Release Data
              </label>
              <input
                type="date"
                id="albumReleaseDate"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                name="albumReleaseDate"
                onChange={handleAlbumChange}
                value={albumReleaseDate}
              />
            </div>
            <div className="flex gap-2 flex-col">
              <label
                htmlFor="albumLanguages"
                className="block text-sm font-medium text-gray-300"
              >
                Languages
              </label>
              <input
                type="text"
                id="albumLanguages"
                placeholder="Enter languages"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                name="albumLanguage"
                value={albumLanguage}
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex gap-2 flex-col md:col-span-2">
              <label
                htmlFor="albumDescription"
                className="block text-sm font-medium text-gray-300"
              >
                Album description
              </label>
              <textarea
                id="albumDescription"
                placeholder="Enter album description"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
                name="albumDescription"
                value={albumDescription}
                onChange={handleAlbumChange}
              />
            </div>
          </article>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Song Details
          </h3>
          <article className="mt-3 flex flex-col gap-4">
            {songs.map((value, index) => {
              return (
                <section
                  className="bg-gray-800 rounded-lg p-4 border border-gray-600"
                  key={index}
                >
                  <h4 className="text-center text-lg font-medium text-white mb-3">
                    Song {index + 1}
                  </h4>
                  <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-2 flex-col">
                      <label
                        htmlFor="songName"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Song Name
                      </label>
                      <input
                        type="text"
                        id="songName"
                        placeholder="Enter song name"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={value.songName}
                        name="songName"
                        onChange={(e) => handleSongChange(e, index)}
                      />
                    </div>
                    <div className="flex gap-2 flex-col">
                      <label
                        htmlFor="songFile"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Song File
                      </label>
                      <input
                        type="file"
                        id="songFile"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                        onChange={(e) => handleSongFileChange(e, index)}
                        name="songFile"
                      />
                    </div>
                    <div className="flex gap-2 flex-col">
                      <label
                        htmlFor="songThumbnail"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Song Thumbnail
                      </label>
                      <input
                        type="file"
                        id="songThumbnail"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                        onChange={(e) => handleSongFileChange(e, index)}
                        name="songThumbnail"
                      />
                    </div>
                    <div className="flex gap-2 flex-col">
                      <label
                        htmlFor="singers"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Singers
                      </label>
                      <input
                        type="text"
                        id="singers"
                        placeholder="Enter singers"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onChange={(e) => handleSongChange(e, index)}
                        value={value.songSingers}
                        name="songSingers"
                      />
                    </div>
                    <div className="flex gap-2 flex-col">
                      <label
                        htmlFor="mood"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Mood
                      </label>
                      <input
                        type="text"
                        id="mood"
                        placeholder="Enter mood"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onChange={(e) => handleSongChange(e, index)}
                        name="songMood"
                        value={value.songMood}
                      />
                    </div>
                    <div className="flex gap-2 flex-col">
                      <label
                        htmlFor="director"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Director
                      </label>
                      <input
                        type="text"
                        id="director"
                        placeholder="Enter director"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onChange={(e) => handleSongChange(e, index)}
                        name="songDirector"
                        value={value.songDirector}
                      />
                    </div>
                    <div className="flex justify-between md:col-span-2">
                      <div>
                        {songs.length - 1 === index && (
                          <input
                            type="button"
                            value="Add Song"
                            onClick={addSongs}
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md cursor-pointer transition-colors"
                          />
                        )}
                      </div>
                      <div>
                        {songs.length > 1 && (
                          <input
                            type="button"
                            value="Remove Song"
                            onClick={() => removeSong(index)}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md cursor-pointer transition-colors"
                          />
                        )}
                      </div>
                    </div>
                  </main>
                </section>
              );
            })}
          </article>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
            disabled={isLoading}
          >
            {isLoading ? "Uploading..." : "Upload Album"}
          </button>
        </form>
      </article>
      {isLoading && <Spinner />}
    </section>
  );
};

export default AddAlbum;