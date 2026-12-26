#include "platform/Window.h"
#include "core/Log.h"
#include "core/FileSystem.h"
#include "launcher/Collection.h"
#include "net/CoopSession.h"

static int netTestAttempt(echo::CoopSession& session, const std::string& host, int port,
                          const std::string& code, const char* label) {
    session.setServer(host, port);
    if (code.empty()) session.hostGame("NetTest", 4242, em::Vec3(0, 0, 0));
    else session.joinGame(code, "NetTest");

    for (int i = 0; i < 600; i++) {
        session.update(0.05f);
        if (session.phase() == echo::COOP_LOBBY && !session.code().empty()) {
            LOG_INFO("NetTest %s OK: code=%s players=%d ping=%.0fms invite=%s",
                     label, session.code().c_str(), session.playerCount(), session.ping(),
                     session.invite().c_str());
            return 0;
        }
        if (session.phase() == echo::COOP_ERROR) {
            LOG_INFO("NetTest %s Fehler: %s", label, session.errorText().c_str());
            return 3;
        }
        Sleep(50);
    }
    LOG_ERROR("NetTest %s TIMEOUT (phase %d)", label, session.phase());
    return 4;
}

static int runNetTest(const std::string& address, const std::string& code) {
    echo::fs::init();
    echo::logInit("echo.log");

    std::string host = address;
    int port = 8759;
    size_t colon = address.rfind(':');
    if (colon != std::string::npos) {
        port = std::atoi(address.c_str() + colon + 1);
        host = address.substr(0, colon);
    }

    echo::CoopSession session;
    session.init("aetheria", nullptr);

    int closedPort = port > 40000 ? port - 1 : port + 9000;
    int first = netTestAttempt(session, host, closedPort, code, "Fehlversuch");
    if (first == 0) {
        LOG_ERROR("NetTest: Port %d hätte geschlossen sein sollen", closedPort);
        session.shutdown();
        echo::logShutdown();
        return 5;
    }
    session.leave();

    int second = netTestAttempt(session, host, port, code, "Zweitversuch");
    if (second == 0) {
        for (int k = 0; k < 60; k++) session.update(0.05f);
        LOG_INFO("NetTest roster=%d ping=%.0fms", session.playerCount(), session.ping());
        session.leave();
    }
    session.shutdown();
    echo::logShutdown();
    return second;
}

int main(int argc, char** argv) {
    for (int i = 1; i < argc; i++) {
        if (std::string(argv[i]) != "-nettest") continue;
        std::string address = i + 1 < argc ? argv[i + 1] : "127.0.0.1:8759";
        std::string code = i + 2 < argc ? argv[i + 2] : std::string();
        return runNetTest(address, code);
    }
    bool showConsole = false;
    bool windowed = false;
    int forcedPreset = -1;
    int testFrames = 0;
    int testCard = -1;
    int testPlay = -1;
    bool testMapOpen = false;
    bool testAutoRun = false;
    std::string testOrt;
    std::string shotPath;

    for (int i = 1; i < argc; i++) {
        std::string a = argv[i];
        if (a == "-console") showConsole = true;
        else if (a == "-windowed") windowed = true;
        else if (a == "-preset" && i + 1 < argc) forcedPreset = std::atoi(argv[++i]);
        else if (a == "-frames" && i + 1 < argc) testFrames = std::atoi(argv[++i]);
        else if (a == "-shot" && i + 1 < argc) shotPath = argv[++i];
        else if (a == "-card" && i + 1 < argc) testCard = std::atoi(argv[++i]);
        else if (a == "-play" && i + 1 < argc) testPlay = std::atoi(argv[++i]);
        else if (a == "-map") testMapOpen = true;
        else if (a == "-pruefen") testPlay = 9;
        else if (a == "-run") testAutoRun = true;
        else if (a == "-klinik") testPlay = 8;
        else if (a == "-ort" && i + 1 < argc) testOrt = argv[++i];
    }

    if (!showConsole) {
        HWND console = GetConsoleWindow();
        if (console) ShowWindow(console, SW_HIDE);
    }

    echo::fs::init();
    echo::logInit("echo.log");
    LOG_INFO("FelWorks Game Collection %s", ECHO_VERSION);
    LOG_INFO("Root: %s", echo::fs::rootDir().c_str());

    echo::WindowDesc desc;
    desc.title = "FelWorks Game Collection";
    desc.width = 0;
    desc.height = 0;
    desc.fullscreen = !windowed;

    echo::Window window;
    if (!window.create(desc)) {
        MessageBoxA(nullptr, "Fenster konnte nicht erstellt werden.\nOpenGL 3.3 wird benötigt.", "FelWorks", MB_ICONERROR);
        return 1;
    }

    felworks::Collection collection;
    if (!collection.init(&window, forcedPreset, windowed)) {
        MessageBoxA(nullptr, "Initialisierung fehlgeschlagen.\nDetails in echo.log", "FelWorks", MB_ICONERROR);
        window.destroy();
        return 2;
    }

    collection.setTestMode(testFrames, shotPath, testCard);
    collection.setTestPlay(testPlay);
    collection.setTestMapOpen(testMapOpen);
    collection.setTestAutoRun(testAutoRun);
    collection.setTestOrt(testOrt);
    collection.run();
    int testResult = collection.result();
    collection.shutdown();
    window.destroy();

    LOG_INFO("Shutdown complete");
    echo::logShutdown();
    return testResult;
}
