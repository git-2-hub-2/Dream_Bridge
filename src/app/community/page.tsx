'use client';

import { useState } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Loader2, Users, Search, Plus, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ChatWindow } from './_components/chat-window';
import { careerTreeData } from '@/lib/career-tree-data';

// Generate communities from career tree
const allCommunities = careerTreeData.map(category => ({
  id: category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
  name: category.name,
}));

export default function CommunityPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const [activeCommunity, setActiveCommunity] = useState<{ id: string; name: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const userCommunitiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, `users/${user.uid}/communities`);
  }, [user, firestore]);

  const { data: userCommunityDocs, isLoading: isLoadingUserCommunities } = useCollection(userCommunitiesQuery);

  const joinedCommunityIds = userCommunityDocs?.map(doc => doc.id) || [];

  const handleJoinCommunity = (communityId: string) => {
    if (!user || !firestore) return;
    const communityRef = doc(firestore, 'communities', communityId);
    setDocumentNonBlocking(communityRef, {
      members: arrayUnion(user.uid),
      name: allCommunities.find(c => c.id === communityId)?.name || 'Community'
    }, { merge: true });

    // Add to user's subcollection for easier querying
    const userCommunityRef = doc(firestore, `users/${user.uid}/communities`, communityId);
    setDocumentNonBlocking(userCommunityRef, { joinedAt: new Date().toISOString() });
  };

  const handleLeaveCommunity = (communityId: string) => {
    if (!user || !firestore) return;
    // Remove from the main community document's member list
    const communityRef = doc(firestore, 'communities', communityId);
    setDocumentNonBlocking(communityRef, {
      members: arrayRemove(user.uid)
    }, { merge: true });
    
    // Remove the reference from the user's private subcollection
    const userCommunityRef = doc(firestore, `users/${user.uid}/communities`, communityId);
    deleteDocumentNonBlocking(userCommunityRef);

    // If the user leaves the active community, reset the chat window
    if(activeCommunity?.id === communityId) {
        setActiveCommunity(null);
    }
  };

  const filteredCommunities = allCommunities.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const joinedCommunities = allCommunities.filter(c => joinedCommunityIds.includes(c.id));
  const unjoinedCommunities = filteredCommunities.filter(c => !joinedCommunityIds.includes(c.id));

  if (isUserLoading || isLoadingUserCommunities) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left Sidebar */}
      <aside className="w-1/3 min-w-[300px] max-w-[400px] border-r overflow-y-auto">
        <div className="p-4 space-y-4">
          <h2 className="text-2xl font-headline font-bold">Communities</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search communities..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="p-4 space-y-6">
            {joinedCommunities.length > 0 && (
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2">Joined</h3>
                    <div className="space-y-2">
                        {joinedCommunities.map(community => (
                            <div key={community.id} onClick={() => setActiveCommunity(community)} className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-muted">
                                <Avatar>
                                    <AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium flex-1">{community.name}</span>
                                 <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); handleLeaveCommunity(community.id)}}>
                                    <Check className="h-4 w-4 mr-2"/>
                                    Joined
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
             <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">Explore</h3>
                <div className="space-y-2">
                    {unjoinedCommunities.map(community => (
                         <div key={community.id} className="flex items-center gap-3 p-2 rounded-lg">
                            <Avatar>
                                <AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium flex-1">{community.name}</span>
                            <Button size="sm" variant="outline" onClick={() => handleJoinCommunity(community.id)}>
                                <Plus className="h-4 w-4 mr-2"/>
                                Join
                            </Button>
                        </div>
                    ))}
                </div>
             </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        {activeCommunity ? (
          <ChatWindow communityId={activeCommunity.id} communityName={activeCommunity.name} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Users className="h-20 w-20 text-muted-foreground" />
            <h2 className="text-2xl font-semibold mt-4">Welcome to Communities</h2>
            <p className="text-muted-foreground mt-2">Select a community to start chatting.</p>
          </div>
        )}
      </main>
    </div>
  );
}
