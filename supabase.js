const supabaseUrl = "https://rgzqaaldzbfboaivppsn.supabase.co";

const supabaseKey = "sb_publishable_t7R5mLr-zmxgyNhCCIHbbw_xXzOSqi8";

const supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

console.log("Cliente de Supabase inicializado correctamente");

async function probarConexion() {                                           /*crea una función que puede esperar una respuesta de Supabase.*/
 
    const { data, error } = await supabaseClient
        .from("usuarios")                                                   /*selecciona tu tabla*/
        .select("codcli")                                                   /*solicita la columna codcli*/
        .limit(1);                                                          /*solicita como máximo un registro.*/
 
    if (error) {
        console.error("Código:", error.code);
        console.error("Mensaje:", error.message);
        console.error("Detalles:", error.details);
    } else {
        console.log("Consulta realizada correctamente:", data);
    }
 
}
 
probarConexion();
