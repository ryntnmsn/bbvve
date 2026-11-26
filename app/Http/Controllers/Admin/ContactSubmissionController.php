<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactSubmission;
use Inertia\Inertia;
use Inertia\Response;

class ContactSubmissionController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/ContactSubmissions/Index', [
            'submissions' => ContactSubmission::query()
                ->latest('created_at')
                ->paginate(15)
                ->through(fn (ContactSubmission $submission): array => $submission->only(
                    'id',
                    'full_name',
                    'email',
                    'phone',
                    'hoa_name',
                    'apartment_count',
                    'management_support',
                    'message',
                    'created_at',
                )),
        ]);
    }
}
