<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'full_name',
    'email',
    'phone',
    'hoa_name',
    'apartment_count',
    'management_support',
    'message',
    'privacy_accepted',
])]
class ContactSubmission extends Model {}
