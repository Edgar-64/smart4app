import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://glqltmzqyzrpzuktmmss.supabase.co";
const SUPABASE_KEY = "sb_publishable_Uqb4kBjcfLnibedhWV8Wqg_yAjxDFeT";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const sensorRepo = new SensorRepositorio(supabase);
const atuadorRepo = new AtuadorRepositorio(supabase);

const telaPainel = new TelaPainel(
  sensorRepo,
  atuadorRepo,
  document.getElementById("painel")
);

telaPainel.aoEntrar();