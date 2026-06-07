using System.Text.Json;

namespace PharmacyApp.Api.Services;

/// <summary>
/// A tiny thread-safe JSON-file-backed collection store.
/// Each entity type is persisted to its own .json file under the data directory.
/// </summary>
public class JsonStore<T>
{
    private readonly string _filePath;
    private readonly SemaphoreSlim _lock = new(1, 1);
    private static readonly JsonSerializerOptions _options = new()
    {
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    public JsonStore(string filePath)
    {
        _filePath = filePath;
        var dir = Path.GetDirectoryName(_filePath);
        if (!string.IsNullOrEmpty(dir))
            Directory.CreateDirectory(dir);
    }

    public async Task<List<T>> ReadAllAsync()
    {
        await _lock.WaitAsync();
        try
        {
            if (!File.Exists(_filePath))
                return new List<T>();

            await using var stream = File.OpenRead(_filePath);
            if (stream.Length == 0)
                return new List<T>();

            var items = await JsonSerializer.DeserializeAsync<List<T>>(stream, _options);
            return items ?? new List<T>();
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task WriteAllAsync(List<T> items)
    {
        await _lock.WaitAsync();
        try
        {
            // Write to a temp file then move, so a crash never corrupts the store.
            var tempPath = _filePath + ".tmp";
            await using (var stream = File.Create(tempPath))
            {
                await JsonSerializer.SerializeAsync(stream, items, _options);
            }
            File.Move(tempPath, _filePath, overwrite: true);
        }
        finally
        {
            _lock.Release();
        }
    }
}
