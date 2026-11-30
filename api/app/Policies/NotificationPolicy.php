<?php

namespace App\Policies;

use App\Models\Notification;
use App\Models\User;

class NotificationPolicy
{
    public function marquerLue(User $user, Notification $notification): bool
    {
        return $user->id === $notification->destinataire_id;
    }
}