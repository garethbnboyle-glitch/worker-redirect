export default {
  async fetch(req) {
    const url = new URL(req.url);
    const group = url.searchParams.get('group');  // Get the group ID from the URL query parameter

    // If no group ID is provided, return a 400 error or redirect to a default page
    if (!group) {
      return new Response('Group ID is required', { status: 400 });
    }

    // Redirect to the first clue page on Google Sites with the group ID as a query parameter
    const redirectUrl = `https://sites.google.com/cranndance.com/iciretreasurehunt2025/clue1-hello?group=${group}`;
    
    return Response.redirect(redirectUrl, 302);  // Perform the redirect
  }
};
