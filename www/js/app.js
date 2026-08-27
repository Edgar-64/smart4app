import { createClient } from "@supabase/supabase-js";

import { SensorRepositorio } from "./repositories/SensorRepositorio.js";

import { AtuadorRepositorio } from "./repositories/AtuadorRepositorio.js";

import { TelaPainel } from "./screens/TelaPainel.js";

// ===============================
// CONFIGURAÇÃO DO SUPABASE
// ===============================

const SUPABASE_URL = "https://glqltmzqyzrpzuktmmss.supabase.co";

const SUPABASE_KEY = "sb_publishable_Uqb4kBjcfLnibedhWV8Wqg_yAjxDFeT";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ===============================
// REPOSITÓRIOS
// ===============================

const sensorRepo = new SensorRepositorio(supabase);

const atuadorRepo = new AtuadorRepositorio(supabase);

// ===============================
// TELA
// ===============================

const elementoPainel = document.getElementById("painel");

const telaPainel = new TelaPainel(sensorRepo, atuadorRepo, elementoPainel);

// ===============================
// INICIAR A TELA
// ===============================

telaPainel.aoEntrar();

// ===============================
// TESTE DO SENSOR
// ===============================

async function teste() {
  try {
    const sensores = await sensorRepo.listarAtivos();

    console.log("Sensores:", sensores);
  } catch (erro) {
    console.error("Erro ao buscar sensores:", erro);
  }
}

teste();
