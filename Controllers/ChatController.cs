using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using ExamenChatUMG.Models;

namespace ExamenChatUMG.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChatController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public ChatController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpGet]
        public async Task<IActionResult> ObtenerMensajes()
        {
            List<ChatMensaje> mensajes = new();

            string conexion =
                _configuration.GetConnectionString("DefaultConnection");

            using SqlConnection cn = new(conexion);

            await cn.OpenAsync();

            string sql = @"
                SELECT TOP 100 *
                FROM Chat_Mensaje
                ORDER BY ID_Mensaje DESC";

            using SqlCommand cmd = new(sql, cn);

            using SqlDataReader dr =
                await cmd.ExecuteReaderAsync();

            while (await dr.ReadAsync())
            {
                mensajes.Add(new ChatMensaje
                {
                    Id = Convert.ToInt32(dr["ID_Mensaje"]),
                    Login_Emisor = dr["Login_Emisor"].ToString() ?? "",
                    Contenido = dr["Contenido"].ToString() ?? "",
                    FechaHora = Convert.ToDateTime(dr["Fecha_Envio"])
                });
            }

            return Ok(mensajes);
        }
    }
}