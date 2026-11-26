<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Articles', [
            'articles' => Article::query()
                ->where('status', 'published')
                ->with('category:id,name')
                ->latest('updated_at')
                ->paginate(9)
                ->through(fn (Article $article): array => [
                    ...$article->only('title', 'slug', 'excerpt', 'updated_at'),
                    'category' => $article->category?->name,
                    'thumbnail_url' => $article->thumbnail_path
                        ? Storage::disk('public')->url($article->thumbnail_path)
                        : null,
                ]),
        ]);
    }

    public function show(Article $article): Response
    {
        abort_unless($article->status === 'published', 404);

        $article->load('category:id,name');

        return Inertia::render('Public/Article', [
            'article' => [
                ...$article->only('title', 'excerpt', 'body', 'updated_at'),
                'category' => $article->category?->name,
                'thumbnail_url' => $article->thumbnail_path
                    ? Storage::disk('public')->url($article->thumbnail_path)
                    : null,
            ],
        ]);
    }
}
