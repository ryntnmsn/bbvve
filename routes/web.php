<?php

use App\Http\Controllers\Admin\ArticleCategoryController;
use App\Http\Controllers\Admin\ArticleController;
use App\Http\Controllers\Admin\ContactSubmissionController;
use App\Http\Controllers\Admin\EmailSubscriptionController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\Public\ArticleController as PublicArticleController;
use App\Http\Controllers\Public\ContactController;
use App\Models\Article;
use App\Models\EmailSubscription;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

Route::get('/', function () {
    $featuredArticles = Article::query()
        ->where('status', 'published')
        ->with('category:id,name')
        ->latest('updated_at')
        ->limit(3)
        ->get()
        ->map(fn (Article $article): array => [
            ...$article->only('title', 'slug', 'excerpt', 'updated_at'),
            'category' => $article->category?->name,
            'thumbnail_url' => $article->thumbnail_path
                ? Storage::disk('public')->url($article->thumbnail_path)
                : null,
        ]);

    return Inertia::render('Public/Home', [
        'featuredArticles' => $featuredArticles,
    ]);
})->name('home');
Route::get('/about', fn () => Inertia::render('Public/About'))->name('about');
Route::get('/services', fn () => Inertia::render('Public/Services'))->name('services');
Route::get('/faq', fn () => Inertia::render('Public/Faq'))->name('faq');
Route::get('/privacy-policy', fn () => Inertia::render('Public/PrivacyPolicy'))->name('privacy-policy');
Route::get('/terms-and-conditions', fn () => Inertia::render('Public/TermsAndConditions'))->name('terms-and-conditions');
Route::get('/articles', [PublicArticleController::class, 'index'])->name('articles.index');
Route::get('/articles/{article:slug}', [PublicArticleController::class, 'show'])->name('articles.show');
Route::get('/contact', [ContactController::class, 'show'])->name('contact');
Route::post('/contact/inquiries', [ContactController::class, 'store'])->middleware('throttle:contact')->name('contact.store');

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', function () {
        if (Auth::user()?->is_admin) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Admin/Login');
    })->name('login');

    Route::post('/login', [AdminAuthController::class, 'authenticate'])
        ->middleware('throttle:admin-login')
        ->name('login.store');

    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/dashboard', function (Request $request) {
            return Inertia::render('Admin/Dashboard', [
                'admin' => $request->user()->only('name', 'email'),
                'counts' => [
                    'users' => User::query()->count(),
                    'articles' => Article::query()->count(),
                    'subscriptions' => EmailSubscription::query()->count(),
                ],
            ]);
        })->name('dashboard');

        Route::resource('articles', ArticleController::class);
        Route::resource('article-categories', ArticleCategoryController::class)->except('show');
        Route::resource('users', UserController::class);
        Route::get('/email-subscriptions', [EmailSubscriptionController::class, 'index'])->name('email-subscriptions.index');
        Route::get('/contact-submissions', [ContactSubmissionController::class, 'index'])->name('contact-submissions.index');

        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');
    });
});
