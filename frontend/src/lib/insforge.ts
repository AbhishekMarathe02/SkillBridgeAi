import { createClient } from '@insforge/sdk';

export const insforge = createClient({
  baseUrl: 'https://792it7th.us-east.insforge.app',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNjQyOTN9.PcmX7EHFGe9QvdhCT8puFzfwiVxw5Dkz_0500vInvh4',
});

export default insforge;
