import { Link, useNavigate, useParams } from "react-router-dom";
import { PokemonDetail, getPokemonDetail } from "@/utils/apis/pokemon";
import React, { useEffect, useState } from "react";
import { typeColors } from "@/utils/typeColor";

import {
  getPokemonsFromLocalStorage,
  isNicknameUsed,
  savePokemonsToLocalStorage,
} from "@/utils/savePoke";

import Layout from "@/components/layout";
import { Type } from "@/utils/apis/pokemon/types";

const Battle = () => {
  const navigate = useNavigate();
  const { pokeId } = useParams();
  const [toggleSuccess, setToggleSuccess] = useState<boolean>(false);
  const [failModal, setFailModal] = useState<boolean>(false);
  const [poke, setPoke] = useState<PokemonDetail | null>(null);
  const [nickname, setNickname] = useState("");
  const [nicknameError, setNicknameError] = useState<string>("");

  useEffect(() => {
    if (pokeId) {
      fetchPokemon(pokeId);
    }
  }, [pokeId]);

  const fetchPokemon = async (id: string) => {
    try {
      const result = await getPokemonDetail(id);
      setPoke(result);
    } catch (error) {
      console.log(error);
    }
  };

  const openSuccessModal = () => {
    setNickname("");
    setNicknameError("");
    setToggleSuccess(true);
  };

  const closeSuccessModal = () => {
    setToggleSuccess(false);
    setNickname("");
    setNicknameError("");
  };

  const catchPoke = () => {
    const catchProbability = Math.random();
    if (catchProbability <= 0.5) {
      openSuccessModal();
    } else {
      setFailModal(true);
    }
  };

  const handleNickname = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNickname(e.target.value);
  };

  const onSubmitPokemon = () => {
    const pokemons = getPokemonsFromLocalStorage();
    const trimmed = nickname.trim();

    if (isNicknameUsed(pokemons, trimmed)) {
      setNicknameError("Nickname sudah dipakai, coba yang lain.");
      return;
    }
    setNicknameError("");

    const dataPoke = poke ? { ...poke, nickname: trimmed } : null;

    if (dataPoke) {
      const updatedPokemons = [...pokemons, dataPoke];
      savePokemonsToLocalStorage(updatedPokemons);
    }

    setToggleSuccess(false);
    navigate("/mypokemon");
  };

  return (
    <Layout>
      {/* LOADING */}
      {!poke && (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-28 w-28 border-b-2 border-gray-400 mx-auto mb-4" />
            <p className="text-gray-200 text-lg font-bold">
              Loading Pokémon...
            </p>
          </div>
        </div>
      )}

      {/* MAIN */}
      {poke && (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 p-4 relative overflow-hidden">
          {/* Subtle background elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-4 h-4 bg-gray-500 rounded-full animate-ping"></div>
            <div className="absolute bottom-20 right-20 w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
          </div>

          <div className="container mx-auto px-4 py-8 relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-100 bg-clip-text text-transparent drop-shadow-sm">
              Pokémon Capture Arena
            </h1>

            {/* Arena Card */}
            <section className="rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-600/30 bg-gray-800/60 backdrop-blur-sm">
              {/* Info + Sprite */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
                <div className="md:w-1/2 w-full bg-gray-700/60 rounded-xl p-5 border border-gray-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold capitalize text-gray-100">
                      {poke.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {poke.types.map((item: Type, key: number) => (
                      <span
                        key={key}
                        className={`px-3 py-1 rounded-full text-xs md:text-sm font-semibold text-gray-100 capitalize shadow-lg ${
                          typeColors[item.type.name.toLowerCase()] ||
                          "bg-gray-600"
                        }`}
                      >
                        {item.type.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:w-1/2 w-full flex justify-center md:justify-end">
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${poke.id}.gif`}
                    alt={`${poke.name} sprite`}
                    className="w-44 h-44 md:w-56 md:h-56 object-contain transition-transform duration-300 hover:scale-105 shadow-2xl rounded-full border-4 border-gray-500/30 bg-gray-900/20]"
                    onError={(e) => {
                      (
                        e.target as HTMLImageElement
                      ).src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${poke.id}.gif`;
                    }}
                  />
                </div>
              </div>

              {/* Center Poké Ball */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 relative animate-bounce shadow-xl">
                  <div className="w-full h-1/2 bg-red-600 rounded-t-full border-b-2 border-gray-800" />
                  <div className="w-full h-1/2 bg-gray-200 rounded-b-full" />
                  <div className="absolute top-1/2 left-0 w-full h-px bg-gray-800 -translate-y-1/2" />
                  <div className="absolute top-1/2 left-1/2 w-5 h-5 bg-gray-200 rounded-full border-2 border-gray-800 -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  type="button"
                  onClick={catchPoke}
                  aria-label="Throw Poké Ball"
                  className="group relative bg-gradient-to-r from-gray-700 via-gray-600 to-gray-800 hover:from-gray-600 hover:via-gray-500 hover:to-gray-700 text-gray-100 py-3 px-8 rounded-full font-bold text-lg shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 border border-gray-600/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    THROW !
                  </span>
                  <span className="absolute inset-0 rounded-full bg-gray-100/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                <Link
                  to="/"
                  aria-label="Run away"
                  className="group relative flex items-center justify-center bg-gradient-to-r from-gray-700 via-gray-600 to-gray-800 hover:from-gray-600 hover:via-gray-500 hover:to-gray-700 text-gray-100 py-3 px-8 rounded-full font-bold text-lg shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 border border-gray-600/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    RUN
                  </span>
                  <span className="absolute inset-0 rounded-full bg-gray-100/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </div>
            </section>
          </div>

          {/* SUCCESS MODAL (aksesibel, pasti tampil) */}
          {toggleSuccess && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="caught-title"
              aria-describedby="caught-desc"
            >
              <div className="w-full max-w-md mx-4 rounded-2xl border border-gray-500/50 bg-gray-800/90 text-gray-100 shadow-2xl backdrop-blur-sm">
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-green-600/20 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl">
                      ⭐
                    </div>
                    <h2
                      id="caught-title"
                      className="text-2xl font-bold text-gray-200"
                    >
                      Congratulations!
                    </h2>
                    <p
                      id="caught-desc"
                      className="mt-1 text-base text-gray-400"
                    >
                      You caught{" "}
                      <span className="font-semibold capitalize text-gray-100">
                        {poke.name}
                      </span>
                      !
                    </p>
                  </div>

                  <label className="block mb-4">
                    <span className="block mb-2 font-medium text-gray-300">
                      Give it a Nickname
                    </span>
                    <input
                      type="text"
                      value={nickname}
                      onChange={(e) => {
                        setNickname(e.target.value);
                        if (nicknameError) setNicknameError("");
                      }}
                      maxLength={20}
                      placeholder="Enter a cool nickname..."
                      aria-label="Pokémon nickname"
                      className={`block w-full rounded-xl border bg-gray-700/80 py-3 px-4 text-gray-100 shadow-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 dark:bg-gray-700/80 dark:text-gray-100
                      ${
                        nicknameError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-400/40"
                          : "border-gray-600 focus:border-gray-400 focus:ring-gray-400/40"
                      }`}
                    />
                    {nicknameError && (
                      <p className="mt-2 text-sm text-red-400">
                        {nicknameError}
                      </p>
                    )}
                  </label>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={onSubmitPokemon}
                      disabled={!nickname.trim()}
                      className="w-full inline-flex justify-center rounded-xl border border-gray-600 py-3 px-4 font-semibold text-gray-100 hover:bg-gray-700/50 focus:outline-none focus:ring-2 focus:ring-gray-400/40 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      Add to Pokédex
                    </button>
                    <button
                      type="button"
                      onClick={closeSuccessModal}
                      className="w-full inline-flex justify-center rounded-xl border border-gray-600 py-3 px-4 font-semibold text-gray-300 hover:bg-gray-700/50 focus:outline-none focus:ring-2 focus:ring-gray-400/40 transition-all duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {failModal && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="fail-title"
              aria-describedby="fail-desc"
            >
              <div className="w-full max-w-md mx-4 rounded-2xl border border-red-500/30 bg-gray-800/90 text-gray-100 shadow-2xl backdrop-blur-sm">
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-red-600/20 rounded-full mx-auto mb-3 grid place-items-center text-white text-2xl border border-red-500/30">
                    ❌
                  </div>
                  <h2
                    id="fail-title"
                    className="text-2xl font-bold text-red-400"
                  >
                    Oh no!
                  </h2>
                  <p id="fail-desc" className="mt-2 text-gray-300">
                    {poke?.name} broke free!
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      type="button"
                      onClick={() => setFailModal(false)}
                      className="w-full sm:w-auto inline-flex justify-center rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 py-3 px-6 font-semibold text-gray-100 hover:from-gray-600 hover:to-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400/40 transition-all duration-200"
                    >
                      Try Again
                    </button>
                    <Link
                      to="/"
                      className="w-full sm:w-auto inline-flex justify-center rounded-xl bg-gradient-to-r from-gray-600 to-gray-700 py-3 px-6 font-semibold text-gray-100 hover:from-gray-500 hover:to-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400/40 transition-all duration-200"
                    >
                      Run Away
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default Battle;