<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\EmailSubscription;
use Inertia\Inertia;
use Inertia\Response;

class EmailSubscriptionController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/EmailSubscriptions/Index', [
            'subscriptions' => EmailSubscription::query()
                ->latest('created_at')
                ->paginate(15)
                ->through(fn (EmailSubscription $subscription): array => $subscription->only('id', 'email', 'created_at')),
        ]);
    }
}
