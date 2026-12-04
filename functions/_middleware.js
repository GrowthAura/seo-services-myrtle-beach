export async function onRequest(context) {
  const url = new URL(context.request.url);
  const apex = 'seoservicesmyrtlebeach.site';
  if (url.hostname === 'www.' + apex || url.protocol === 'http:') {
    url.hostname = apex;
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
