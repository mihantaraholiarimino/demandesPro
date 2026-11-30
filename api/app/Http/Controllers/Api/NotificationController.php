<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Notification;
use Illuminate\Support\Facades\Gate;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'non_lues' => $user->notificationsRecues()->where('lue', false)->count(),
            'notifications' => $user->notificationsRecues()->latest('id')->paginate(10),
        ]);
    }

        public function marquerLue(Notification $notification)
    {
        Gate::authorize('marquerLue', $notification);

        $notification->update(['lue' => true]);

        return response()->json($notification);
    }

    public function toutLire(Request $request)
    {
        $request->user()->notificationsRecues()
            ->where('lue', false)
            ->update(['lue' => true]);

        return response()->json(['non_lues' => 0]);
    }
}