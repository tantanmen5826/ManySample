namespace ManySample.Models
{
    public class ErrorViewModel
    {
        public string? RequestId { get; set; }
        // testaa
        public bool ShowRequestId => !string.IsNullOrEmpty(RequestId);
    }
}
