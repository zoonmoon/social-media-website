'use client'
import { Alert, Container, Paper } from "@mui/material";
import Header from "@/app/_components/_header";
import { useState, useEffect } from "react";
import LoadingPost from "@/app/_components/_loading-post";
import toast from "react-hot-toast";
import {BlogComposer} from "../../create/page";

export default function CreateBlog({ params }) {

  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const fetchBlog = async () => {
    try {
      const response = await fetch('/api/admin/landing-pages/' + params.slug);
      const responseJSON = await response.json();

      if (!responseJSON.success) throw new Error("Failed to load blog");
      if (!responseJSON.blog || responseJSON.blog.length === 0)
        throw new Error("Blog not found");

      const savedBlog = responseJSON.blog[0];
      let blocks = [];

      if (savedBlog.blocks) {
        try {
          blocks = JSON.parse(savedBlog.blocks);
          if (!Array.isArray(blocks)) throw new Error('Saved blocks are not an array');
        } catch {
          if (typeof savedBlog.content !== 'string' || savedBlog.content.length === 0) {
            throw new Error('Saved landing page blocks are invalid and no saved HTML is available for recovery.');
          }

          blocks = [{
            id: `recovered-${savedBlog.id}`,
            type: 'richtext',
            content: savedBlog.content,
          }];
          toast.error('Saved block data is damaged. Recovered available content from HTML; review it before republishing.');
        }
      } else if (typeof savedBlog.content === 'string' && savedBlog.content.length > 0) {
        blocks = [{
          id: `recovered-${savedBlog.id}`,
          type: 'richtext',
          content: savedBlog.content,
        }];
      }

      setBlog({ ...savedBlog, blocks });

    } catch (error) {
      setLoadError(error.message || "Error loading blog");
      toast.error(error.message || "Error loading blog");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ CORRECT HOOK
  useEffect(() => {
    fetchBlog();
  }, []);

  return (
    <>
      <Header />

      <Container maxWidth="lg" sx={{ marginTop: '20px', marginBottom: '100px' }}>
        {isLoading ? (
          <LoadingPost />
        ) : (
          blog ? (
            <Paper sx={{ padding: '20px' }}>
              <BlogComposer
                id={blog.id}
                blocks={blog.blocks}
                title={blog.title || ""}
                thumbnail={blog.thumbnail || ""}
                meta_title={blog.meta_title || ""}
                meta_description={blog.meta_description || ""}
              />
            </Paper>
          ) : (
            <Alert severity="error">
              {loadError || 'Landing page could not be loaded.'}
            </Alert>
          )
        )}
      </Container>
    </>
  );
}
