<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Menu Cafe Online | Kape QR Menu')</title>
    <meta name="description" content="@yield('meta_description', 'Lihat menu makanan, minuman, dan snack favorit di Kape QR Menu lalu pesan langsung dari meja kamu.')">
    <link rel="canonical" href="{{ url()->current() }}">
    @stack('head')
    <link rel="stylesheet" href="/css/kape-ui.css">
</head>
<body class="@yield('body_class', 'kape-body')">
    @yield('content')
    <script src="/js/demo-store.js"></script>
    @stack('scripts')
</body>
</html>
