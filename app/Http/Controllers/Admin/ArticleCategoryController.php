<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ArticleCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ArticleCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/ArticleCategories/Index', [
            'categories' => ArticleCategory::query()
                ->withCount('articles')
                ->orderBy('name')
                ->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/ArticleCategories/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:article_categories,name'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        ArticleCategory::create($validated);

        return redirect()->route('admin.article-categories.index')->with('success', 'Article category created.');
    }

    public function edit(ArticleCategory $articleCategory): Response
    {
        return Inertia::render('Admin/ArticleCategories/Edit', [
            'category' => $articleCategory->only('id', 'name', 'description'),
        ]);
    }

    public function update(Request $request, ArticleCategory $articleCategory): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('article_categories', 'name')->ignore($articleCategory)],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $articleCategory->update($validated);

        return redirect()->route('admin.article-categories.index')->with('success', 'Article category updated.');
    }

    public function destroy(ArticleCategory $articleCategory): RedirectResponse
    {
        $articleCategory->delete();

        return redirect()->route('admin.article-categories.index')->with('success', 'Article category deleted.');
    }
}
