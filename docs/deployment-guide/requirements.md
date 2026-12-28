---
title: Requirements
description: What your Kubernetes cluster, databases, DNS, TLS and network need before you install SudoDocs on-premises.
---

# Requirements

*On-premises installations.*

## Cluster

- **Kubernetes 1.27 or newer**, with an ingress controller (for example NGINX).
- **Storage for files.** Either a storage class that supports **ReadWriteMany** (NFS, CephFS, EFS, Azure Files) for one volume shared by the app and the sites service, or an S3-compatible object store such as MinIO, Ceph or AWS S3: see [Storage and databases](storage-and-databases.md). A single-node test can use a host path volume.
- **The two SudoDocs images**, for your nodes' processor (amd64 for most clusters; arm64 for ARM nodes), in a registry your cluster can pull from. Both run as a non-root user.
- **Capacity**, by default: the web app 2 × 512 MiB, the worker 512 MiB, the heavy worker (site builds, diagrams, conversions) 1 GiB with a 3 GiB limit, the sites service 2 × 128 MiB, plus the databases.

## Databases

- **PostgreSQL 15 or newer** with the **pgvector** extension available. Redis 7 or newer is optional - only when jobs run through a separate worker process instead of in-process.
- Or the bundled PostgreSQL and Redis, for a trial. For production use your own: see [Storage and databases](storage-and-databases.md).

## Names and certificates

- **One name for the app**, for example `sudodocs.example.com`.
- **A wildcard for published sites**, for example `*.docs.example.com`. Each site is served at `name.docs.example.com`.
- Both point at your ingress.
- **TLS is required.** Sign-in cookies are only sent over HTTPS: over plain HTTP nobody can sign in. Use one certificate for the app name and the wildcard, or let your ingress manage them.

## Mail

An SMTP server or an internal relay. Sign-up confirmation, password resets, invitations and licence reminders go by mail; without it nobody can confirm a sign-up. See [Mail and network](mail-and-network.md).

## Network

Outbound access to the services you connect: your AI provider's endpoint and GitHub, and optionally Jira and Slack. SudoDocs calls no other address and never calls back to SudoDocs.

## From SudoDocs

- The Helm chart and the images.
- A licence file for your installation: you receive it after sending your installation's id (see [Install](install.md)).
