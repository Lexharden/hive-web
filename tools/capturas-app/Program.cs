using Avalonia;
using Avalonia.Controls;
using Avalonia.Headless;
using Avalonia.Threading;
using Avalonia.VisualTree;
using HiveShock.Avalonia;
using HiveShock.Avalonia.Services;
using HiveShock.Avalonia.ViewModels;
using HiveShock.Avalonia.Views;
using HiveShock.Avalonia.Views.Dialogs;
using HiveShock.Hosting;
using HiveShock.Localization;

// Capturas de HiveShock para la guía (ver capturar.sh). Uso: Capturas <carpeta> <idioma es|en|pt-BR> <tema dark|light> [alto]
var outDir = args.Length > 0 ? args[0] : "out";
var lang = args.Length > 1 ? args[1] : "es";
var theme = args.Length > 2 ? args[2] : "dark";
var height = args.Length > 3 ? int.Parse(args[3]) : 800;
Directory.CreateDirectory(outDir);

AppBuilder.Configure<App>()
    .UseSkia()
    .UseHeadless(new AvaloniaHeadlessPlatformOptions { UseHeadlessDrawing = false })
    .WithInterFont()
    .SetupWithoutStarting();

Loc.Instance.SetLanguage(lang);
var vm = new MainViewModel(new DialogService(), new OverlayService());
var window = new MainWindow { DataContext = vm, Width = 1280, Height = height };
window.Show();
vm.Attach();
vm.SelectedThemeId = theme;
vm.ActivityPanelOpen = false;
// Datos de ejemplo en el idioma de las capturas.
string L(string es, string en, string pt) => lang.StartsWith("en") ? en : lang.StartsWith("pt") ? pt : es;
vm.Studio.Channel = L("tu_usuario", "your_username", "seu_usuario");
Pump(800);

string Fx(params string[] ids) =>
    ids.Select(id => vm.EffectChoices.FirstOrDefault(e => e.Id == id)?.Id).FirstOrDefault(x => x != null)
    ?? vm.EffectChoices.First().Id;

// ---------- Tutorial
vm.Tutorial.StartCommand.Execute(null);
for (var i = 0; i < vm.Tutorial.Steps.Count; i++) { Shot($"tutorial-{i:00}"); vm.Tutorial.NextCommand.Execute(null); }
Pump(300);

// ---------- Inicio
vm.GoStudio(); Tab(0); Shot("inicio");
Tab(1);
foreach (var s in new[] { "general", "gifts", "goals", "alerts", "counter", "twitch" }) { vm.Studio.OverlaySection = s; Shot("overlays-" + s); }
vm.Studio.OverlaySection = "general";

// ---------- TikTok: regalos (con un efecto en cadena) y catálogo
vm.GoTikTok(); Tab(0);
var rose = vm.Gifts.Rows.FirstOrDefault();
if (rose != null) { vm.Gifts.Selected = rose; rose.AddStepCommand.Execute(null); }
Shot("tiktok-regalos");
var withParams = vm.Gifts.Rows.FirstOrDefault(r => r.HasParams);
if (withParams != null) { vm.Gifts.Selected = withParams; Shot("tiktok-regalo-parametros"); }
Tab(1); if (vm.Catalog.Rows.Count > 0) vm.Catalog.Selected = vm.Catalog.Rows[0]; Shot("tiktok-catalogo");

// Chat con dos comandos
Tab(2);
vm.Events.ChatEnabled = true;
vm.Events.AddCommandCommand.Execute(null);
vm.Events.SelectedCommand!.Word = L("curar", "heal", "curar"); vm.Events.SelectedCommand.Effect = Fx("heal");
vm.Events.AddCommandCommand.Execute(null);
vm.Events.SelectedCommand!.Word = L("saltar", "jump", "pular"); vm.Events.SelectedCommand.Effect = Fx("impulse");
Shot("tiktok-chat");

// Eventos
Tab(3); vm.Events.LikesEveryText = "500"; Shot("tiktok-eventos");

// Metas
Tab(4);
vm.Goals.AddCommand.Execute(null);
vm.Goals.Selected!.Label = L("Rosas para +1 vida", "Roses for +1 life", "Rosas para +1 vida"); vm.Goals.Selected.NeedText = "10"; vm.Goals.Selected.GiftsText = "Rose"; vm.Goals.Selected.Effect = Fx("heal"); vm.Goals.Selected.ProgressText = "0/10";
Shot("tiktok-metas");
Tab(5); Shot("tiktok-avanzado");

// ---------- Twitch
vm.GoTwitch();
Tab(0);
vm.Events.TwitchChatEnabled = true;
vm.Events.AddTwitchCommandCommand.Execute(null);
vm.Events.SelectedTwitchCommand!.Word = L("saltar", "jump", "pular"); vm.Events.SelectedTwitchCommand.Effect = Fx("impulse");
Shot("twitch-chat");
Tab(1);
vm.Events.AddBitsRuleCommand.Execute(null); vm.Events.SelectedBitsRule!.MinText = "100"; vm.Events.SelectedBitsRule.Effect = Fx("heal");
vm.Events.AddBitsRuleCommand.Execute(null); vm.Events.SelectedBitsRule!.MinText = "500"; vm.Events.SelectedBitsRule.Effect = Fx("freeze", "damage");
Shot("twitch-bits");
Tab(2); vm.Events.AddRewardCommand.Execute(null); vm.Events.SelectedReward!.Title = L("Soltar un enemigo", "Drop an enemy", "Soltar um inimigo"); Shot("twitch-recompensas");
Tab(3); Shot("twitch-seguidores");

// ---------- Herramientas
vm.GoModeration(); Shot("moderacion");
vm.GoKeyMacros(); vm.KeyMacros.AddMacroCommand.Execute(null);
vm.KeyMacros.SelectedMacro!.Label = L("Saltar", "Jump", "Pular"); vm.KeyMacros.SelectedMacro.Id = L("saltar", "jump", "pular");
Shot("teclas");
vm.GoHelp(); Shot("ayuda");
vm.GoUpdates(); Shot("actualizaciones");
vm.GoAbout(); Shot("acerca");


// ---------- Sesión de prueba: «Sin conexión» + modo ensayo, probar dos regalos y ver la actividad
vm.GoStudio(); Tab(0);
vm.Studio.SelectedMode = BridgeRunMode.Sdk;
vm.Studio.Simulate = true;
Shot("sesion-sin-conexion");
vm.Studio.ConnectCommand.Execute(null);
Pump(2500);
vm.GoTikTok(); Tab(0);
foreach (var r in vm.Gifts.Rows.Take(3)) { vm.Gifts.Selected = r; vm.Gifts.TestCommand.Execute(null); Pump(700); }
vm.ActivityPanelOpen = true;
Shot("actividad");

// ---------- Diálogos
Dialog(new NewProfileDialog("Majora's Mask"), "dialogo-nuevo-perfil");
Dialog(new TwitchRewardDialog(), "dialogo-recompensa");
Dialog(new CloseChoiceDialog(true), "dialogo-cerrar");
Dialog(new LanguageDialog(Languages.Find(lang) ?? Languages.Default, true), "dialogo-idioma");
Console.WriteLine("done");
Environment.Exit(0);

void Pump(int ms)
{
    var end = DateTime.UtcNow.AddMilliseconds(ms);
    while (DateTime.UtcNow < end) { Dispatcher.UIThread.RunJobs(); AvaloniaHeadlessPlatform.ForceRenderTimerTick(); Thread.Sleep(15); }
}
void Tab(int i)
{
    Pump(200);
    var tabs = window.GetVisualDescendants().OfType<TabControl>().Where(t => t.IsEffectivelyVisible).ToList();
    if (tabs.Count > 0 && i < tabs[0].ItemCount) tabs[0].SelectedIndex = i;
    Pump(200);
}
void Shot(string name)
{
    Pump(500);
    window.CaptureRenderedFrame()?.Save(Path.Combine(outDir, name + ".png"));
    Console.WriteLine($"shot {name}");
}
void Dialog(Window w, string name)
{
    w.Show();
    Pump(700);
    w.CaptureRenderedFrame()?.Save(Path.Combine(outDir, name + ".png"));
    Console.WriteLine($"shot {name}");
    w.Close();
}
