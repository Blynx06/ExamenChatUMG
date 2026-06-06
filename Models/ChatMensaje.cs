namespace ExamenChatUMG.Models
{
    public class ChatMensaje
    {
        public int Id { get; set; }

        public string Login_Emisor { get; set; } = string.Empty;

        public string Contenido { get; set; } = string.Empty;

        public DateTime FechaHora { get; set; }
    }
}