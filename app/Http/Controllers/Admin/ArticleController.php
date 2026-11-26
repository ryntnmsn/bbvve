<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\ArticleCategory;
use App\Support\ArticleHtmlSanitizer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $articles = Article::query()
            ->with('category:id,name')
            ->latest('updated_at')
            ->paginate(10)
            ->through(fn (Article $article): array => [
                ...$article->only('id', 'title', 'excerpt', 'status', 'updated_at'),
                'category' => $article->category?->name,
                'thumbnail_url' => $article->thumbnail_path ? Storage::disk('public')->url($article->thumbnail_path) : null,
            ]);

        return Inertia::render('Admin/Articles/Index', [
            'articles' => $articles,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Articles/Create', [
            'categories' => ArticleCategory::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, ArticleHtmlSanitizer $sanitizer): RedirectResponse
    {
        $validated = $request->validate([
            'article_category_id' => ['required', 'integer', 'exists:article_categories,id'],
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'body' => ['required', 'string'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $validated['body'] = $sanitizer->sanitize($validated['body']);
        $validated['slug'] = $this->uniqueSlug($validated['title']);
        $validated['thumbnail_path'] = $request->file('thumbnail')?->store('article-thumbnails', 'public');
        unset($validated['thumbnail']);

        $article = Article::create($validated);

        return redirect()->route('admin.articles.show', $article)
            ->with('success', 'Article created.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Article $article): Response
    {
        $article->load('category:id,name');

        return Inertia::render('Admin/Articles/Show', [
            'article' => [
                ...$article->only('id', 'title', 'excerpt', 'body', 'status', 'created_at', 'updated_at'),
                'category' => $article->category?->name,
                'thumbnail_url' => $article->thumbnail_path ? Storage::disk('public')->url($article->thumbnail_path) : null,
            ],
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Article $article): Response
    {
        return Inertia::render('Admin/Articles/Edit', [
            'article' => [
                ...$article->only('id', 'article_category_id', 'title', 'excerpt', 'body', 'status'),
                'thumbnail_url' => $article->thumbnail_path ? Storage::disk('public')->url($article->thumbnail_path) : null,
            ],
            'categories' => ArticleCategory::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Article $article, ArticleHtmlSanitizer $sanitizer): RedirectResponse
    {
        $validated = $request->validate([
            'article_category_id' => ['required', 'integer', 'exists:article_categories,id'],
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'body' => ['required', 'string'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $validated['body'] = $sanitizer->sanitize($validated['body']);
        $validated['slug'] = $this->uniqueSlug($validated['title'], $article);
        unset($validated['thumbnail']);

        if ($request->hasFile('thumbnail')) {
            if ($article->thumbnail_path) {
                Storage::disk('public')->delete($article->thumbnail_path);
            }

            $validated['thumbnail_path'] = $request->file('thumbnail')->store('article-thumbnails', 'public');
        }

        $article->update($validated);

        return redirect()->route('admin.articles.show', $article)
            ->with('success', 'Article updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Article $article): RedirectResponse
    {
        if ($article->thumbnail_path) {
            Storage::disk('public')->delete($article->thumbnail_path);
        }

        $article->delete();

        return redirect()->route('admin.articles.index')
            ->with('success', 'Article deleted.');
    }

    private function uniqueSlug(string $title, ?Article $article = null): string
    {
        $base = Str::slug($title) ?: 'article';
        $slug = $base;
        $suffix = 2;

        while (Article::query()->where('slug', $slug)->when($article, fn ($query) => $query->where('id', '!=', $article->getKey()))->exists()) {
            $slug = $base.'-'.$suffix++;
        }

        return $slug;
    }
}
