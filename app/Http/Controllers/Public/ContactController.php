<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\ContactSubmission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Public/Contact');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'hoa_name' => ['nullable', 'string', 'max:255'],
            'apartment_count' => ['nullable', 'integer', 'min:1', 'max:100000'],
            'management_support' => ['required', 'in:Administrative Management,Financial Management,Technical Management,Complete HOA Management,Other'],
            'message' => ['required', 'string', 'max:10000'],
            'privacy_accepted' => ['accepted'],
        ]);

        ContactSubmission::query()->create($validated);

        return back()->with('success', 'Thank you for getting in touch. We will respond as soon as possible.');
    }
}
